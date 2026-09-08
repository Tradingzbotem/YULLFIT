'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { deleteAllForUser, deleteEntry, getEntry, listEntries, listUsers, saveEntry, type DbRecord } from '@/lib/db';
import { getSessionEmailFromCookie, isAdminEmail } from '@/lib/yullfit/utils';
import type { BodyCard, CalendarEvent, ClientBrief, Message } from '@/lib/schemas/konto';
import { chatMessagePreview, readChatAttachmentFromForm } from '@/lib/chat-attachment';
import {
  acknowledgeAllInboxItems,
  acknowledgeChatForClient,
  acknowledgeInboxItem,
  collectAdminInbox,
  collectContactInbox,
  HIDDEN_ADMIN_USER_IDS,
  mergeUnreadChatsIntoInbox,
  removeActivitiesBySourceId,
  type AdminInboxItem,
} from '@/lib/admin/activity';
import { ADMIN_CLIENT_CHAT_PATH } from '@/lib/admin/paths';
import { normalizeBodyCard, sortBodyCards, type BodyCardListItem } from '@/lib/panel-card';
import {
  isSlotInPast,
  isValidDateString,
  monthBounds,
  normalizeTime,
  parseMonthParam,
  shiftDate,
  todayLocal,
  type CalendarEventView,
  type PtSlotView,
} from '@/lib/calendar';
import {
  getCalendarEvent,
  listCalendarEvents,
  removeCalendarEvent,
  upsertCalendarEvent,
} from '@/lib/konto/calendar-store';
import {
  createPtSlot,
  findSlotAt,
  getBookingPermission,
  getPtSlot,
  listBookingPermissions,
  listPtSlots,
  PT_SLOTS_OWNER,
  releaseSlotsBookedBy,
  removePtSlot,
  resolveSlotBookerNames,
  setBookingPermission,
  updatePtSlot,
} from '@/lib/konto/pt-booking-store';
import { getChatPermission, listChatPermissions, setChatPermission } from '@/lib/konto/chat-permission-store';
import { YULIA_PERSONAL_CALENDAR_OWNER } from '@/lib/admin/personal-calendar-store';
import { parseOptionalCount } from '@/lib/admin/personal-calendar';
import { prisma } from '@/lib/prisma';
import {
  buildAvailabilityTimes,
  findSlotRangeConflicts,
  formatConflictMessage,
  type SlotRangeConflict,
} from '@/lib/admin/availability-range';
import { sendAdminTelegramNotification } from '@/lib/notifications/telegram';

async function requireAdmin() {
  const cookie = await cookies();
  const email = getSessionEmailFromCookie(cookie.get('session')?.value ?? '');
  if (!isAdminEmail(email)) redirect('/konto');
  return email!;
}

export type AdminClientSummary = {
  email: string;
  name: string | null;
  phone: string | null;
  lastActive: string | null;
  lastMessage: string | null;
  lastMessageAt: string | null;
  hasNewMessage: boolean;
  canBookPersonalTraining: boolean;
  canChatWithYuliia: boolean;
};

export type AdminClientData = {
  email: string;
  name: string | null;
  phone: string | null;
  bodyCard: BodyCard | null;
  bodyCards: BodyCardListItem[];
  brief: ClientBrief | null;
  chat: DbRecord<Message>[];
  canBookPersonalTraining: boolean;
  canChatWithYuliia: boolean;
};

type RegisteredUser = {
  email: string;
  name: string | null;
  phone: string | null;
};

function mapRegisteredUser(row: { email: string; name: string | null; surname: string | null; phone: string | null }): RegisteredUser {
  return {
    email: row.email,
    name: [row.name, row.surname].filter(Boolean).join(' ').trim() || null,
    phone: row.phone?.trim() || null,
  };
}

async function listRegisteredUsers(): Promise<RegisteredUser[]> {
  try {
    const rows = await prisma.user.findMany({
      select: { email: true, name: true, surname: true, phone: true },
    });
    return rows.filter((row) => row.email).map(mapRegisteredUser);
  } catch {
    return [];
  }
}

async function getRegisteredUser(email: string): Promise<RegisteredUser | null> {
  try {
    const row = await prisma.user.findFirst({
      where: { email: { equals: email, mode: 'insensitive' } },
      select: { email: true, name: true, surname: true, phone: true },
    });
    return row?.email ? mapRegisteredUser(row) : null;
  } catch {
    return null;
  }
}

export async function listAdminClients(): Promise<AdminClientSummary[]> {
  await requireAdmin();
  const registered = await listRegisteredUsers();
  const registeredByEmail = new Map(registered.map((row) => [row.email.toLowerCase(), row]));
  const emails = Array.from(
    new Set([
      ...registered.map((row) => row.email),
      ...(await listUsers('measures')),
      ...(await listUsers('chat')),
      ...(await listUsers('profile')),
      ...(await listUsers('notes')),
      ...(await listUsers('trainings')),
      ...(await listUsers('relations')),
    ]),
  ).filter((email) => Boolean(email) && !HIDDEN_ADMIN_USER_IDS.has(email));

  const [permissions, chatPermissions] = await Promise.all([
    listBookingPermissions(emails),
    listChatPermissions(emails),
  ]);

  const summaries = await Promise.all(
    emails.map(async (email) => {
      const [profile, chat, measures] = await Promise.all([
        listEntries<{ name?: string }>(email, 'profile', { order: 'desc', limit: 1 }),
        listEntries<Message>(email, 'chat', { order: 'desc', limit: 1 }),
        listEntries(email, 'measures', { order: 'desc', limit: 1 }),
      ]);
      const latestChat = chat[0];
      const registeredUser = registeredByEmail.get(email.toLowerCase());
      return {
        email,
        name: profile[0]?.payload?.name?.trim() || registeredUser?.name || null,
        phone: registeredUser?.phone || null,
        lastActive: latestChat?.created_at ?? latestChat?.date ?? measures[0]?.date ?? null,
        lastMessage: latestChat ? chatMessagePreview(latestChat.payload) || null : null,
        lastMessageAt: latestChat?.created_at || latestChat?.date || null,
        hasNewMessage: latestChat?.payload?.from === 'user',
        canBookPersonalTraining: permissions.get(email) === true,
        canChatWithYuliia: chatPermissions.get(email) === true,
      };
    }),
  );

  return summaries.sort((a, b) => (b.lastActive ?? '').localeCompare(a.lastActive ?? ''));
}

export async function getAdminClientData(clientEmail: string): Promise<AdminClientData | null> {
  await requireAdmin();
  const email = clientEmail.trim();
  if (!email) return null;

  const [profile, chat, measureRows, notes, registered] = await Promise.all([
    listEntries<{ name?: string }>(email, 'profile', { order: 'desc', limit: 1 }),
    listEntries<Message>(email, 'chat', { order: 'desc', limit: 100 }),
    listEntries<BodyCard>(email, 'measures', { order: 'desc', limit: 200 }),
    listEntries<ClientBrief>(email, 'notes', { order: 'desc', limit: 20 }),
    getRegisteredUser(email),
  ]);

  const name = profile[0]?.payload?.name?.trim() || registered?.name || null;
  const bodyCards = sortBodyCards(
    measureRows
      .filter((row) => row.payload?.kind === 'body_card')
      .map((row) => ({
        id: row.id,
        createdAt: row.created_at,
        card: normalizeBodyCard(row.payload, name ?? ''),
      })),
  );

  return {
    email,
    name,
    phone: registered?.phone || null,
    bodyCard: bodyCards[0]?.card ?? null,
    bodyCards,
    brief: notes.find((row) => row.payload.kind === 'brief')?.payload ?? null,
    chat,
    canBookPersonalTraining: await getBookingPermission(email),
    canChatWithYuliia: await getChatPermission(email),
  };
}

export async function adminSendChatMessage(formData: FormData) {
  await requireAdmin();
  const clientEmail = String(formData.get('clientEmail') ?? '').trim();
  const text = String(formData.get('text') ?? '').trim();
  const attachment = clientEmail ? readChatAttachmentFromForm(formData, clientEmail) : undefined;
  if (!clientEmail || (!text && !attachment)) return;

  const msg: Message = {
    id: `c_${Date.now()}`,
    date: new Date().toISOString().slice(0, 10),
    from: 'coach',
    text,
    ...(attachment ? { attachment } : {}),
  };
  await saveEntry(clientEmail, 'chat', msg);
  revalidateAdminSurfaces();
  revalidatePath('/konto/trener');
  revalidatePath('/konto');
}

export async function adminDeleteClientChatMessage(formData: FormData) {
  await requireAdmin();
  const clientEmail = String(formData.get('clientEmail') ?? '').trim();
  const messageId = String(formData.get('messageId') ?? '').trim();
  if (!clientEmail || !messageId) return;

  const row = await getEntry<Message>(clientEmail, 'chat', messageId);
  if (!row || row.payload.from !== 'user') return;

  await deleteEntry(clientEmail, 'chat', messageId);
  const payloadId = row.payload.id?.trim();
  await Promise.all([
    removeActivitiesBySourceId(`chat:${clientEmail}:${messageId}`),
    payloadId && payloadId !== messageId
      ? removeActivitiesBySourceId(`chat:${clientEmail}:${payloadId}`)
      : Promise.resolve(0),
  ]);
  revalidateAdminSurfaces();
  revalidatePath('/konto/trener');
  revalidatePath('/konto');
}

export async function getAdminCalendarEvents(
  clientEmail: string,
  monthParam?: string,
): Promise<CalendarEventView[]> {
  await requireAdmin();
  const email = clientEmail.trim();
  if (!email) return [];
  const { year, month } = parseMonthParam(monthParam);
  const { from, to } = monthBounds(year, month);
  return listCalendarEvents(email, from, to);
}

export type AdminCalendarMutationState = {
  ok: boolean;
  error?: string;
  at?: number;
};

function readAdminCalendarForm(formData: FormData) {
  const clientEmail = String(formData.get('clientEmail') ?? '').trim();
  const date = String(formData.get('date') ?? '').trim();
  const title = String(formData.get('title') ?? '').trim();
  if (!clientEmail || !isValidDateString(date) || !title) return null;
  return {
    clientEmail,
    date,
    title: title.slice(0, 120),
    time: normalizeTime(String(formData.get('time') ?? '')),
    notes: String(formData.get('notes') ?? '').trim().slice(0, 2000) || undefined,
  };
}

function revalidateAdminSurfaces() {
  revalidatePath('/admin');
  revalidatePath('/admin/wiadomosci');
  revalidatePath('/admin/klienci/wiadomosci');
  revalidatePath('/admin/wymiary');
  revalidatePath('/admin/zdjecia');
  revalidatePath('/admin/kalendarz');
  revalidatePath('/admin/moj-kalendarz');
  revalidatePath('/admin/terminy');
  revalidatePath('/admin/cele');
  revalidatePath('/admin/klienci');
  revalidatePath('/admin/aktywnosc');
}

export async function getAdminInbox(clients?: AdminClientSummary[]): Promise<AdminInboxItem[]> {
  await requireAdmin();
  const [items, list] = await Promise.all([
    collectAdminInbox(),
    clients ? Promise.resolve(clients) : listAdminClients(),
  ]);
  return mergeUnreadChatsIntoInbox(
    items,
    list.map((client) => ({
      email: client.email,
      name: client.name,
      hasNewMessage: client.hasNewMessage,
      at: client.lastActive || undefined,
    })),
  ).filter((item) => !(item.read && item.sourceId.endsWith(':latest') && !item.summary));
}

export async function getContactInbox(): Promise<AdminInboxItem[]> {
  await requireAdmin();
  return collectContactInbox();
}

export async function adminMarkContactRead(sourceId: string) {
  await requireAdmin();
  const id = sourceId.trim();
  if (!id) return;
  const items = await collectContactInbox();
  const item = items.find((row) => row.sourceId === id || row.id === id);
  if (!item || item.read) return;
  await acknowledgeInboxItem(item);
}

export async function adminMarkInboxItemReadAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get('id') ?? '').trim();
  const sourceId = String(formData.get('sourceId') ?? '').trim();
  const synthetic = String(formData.get('synthetic') ?? '') === '1';
  const type = String(formData.get('type') ?? '').trim();
  const title = String(formData.get('title') ?? '').trim();
  const summary = String(formData.get('summary') ?? '').trim();
  const href = String(formData.get('href') ?? '').trim() || '/admin/aktywnosc';
  const actorEmail = String(formData.get('actorEmail') ?? '').trim() || undefined;
  const actorName = String(formData.get('actorName') ?? '').trim() || undefined;
  const createdAt = String(formData.get('createdAt') ?? '').trim() || new Date().toISOString();
  if (!id || !sourceId) return;
  await acknowledgeInboxItem({
    id,
    kind: 'admin_activity',
    type: (type || 'contact') as AdminInboxItem['type'],
    title: title || 'Aktywność',
    summary,
    actorEmail,
    actorName,
    href,
    read: true,
    date: createdAt.slice(0, 10),
    createdAt,
    sourceId,
    synthetic,
  });
}

export async function adminMarkAllInboxReadAction() {
  await requireAdmin();
  const items = await getAdminInbox();
  await acknowledgeAllInboxItems(items);
}

export async function adminMarkClientChatRead(clientEmail: string) {
  await requireAdmin();
  const email = clientEmail.trim();
  if (!email) return;
  await acknowledgeChatForClient(email);
  await acknowledgeInboxItem({
    id: `synth-chat-${email}`,
    kind: 'admin_activity',
    type: 'chat',
    title: `Wiadomość od ${email}`,
    summary: '',
    actorEmail: email,
    href: `${ADMIN_CLIENT_CHAT_PATH}?client=${encodeURIComponent(email)}`,
    read: true,
    date: new Date().toISOString().slice(0, 10),
    createdAt: new Date().toISOString(),
    sourceId: `chat:${email}:latest`,
    synthetic: true,
  });
}

function revalidateAdminCalendar() {
  revalidateAdminSurfaces();
  revalidatePath('/konto/kalendarz');
  revalidatePath('/konto');
}

export async function adminSaveCalendarEventAction(
  _prev: AdminCalendarMutationState,
  formData: FormData,
): Promise<AdminCalendarMutationState> {
  await requireAdmin();
  try {
    const parsed = readAdminCalendarForm(formData);
    if (!parsed) return { ok: false, error: 'missing' };

    const existingId = String(formData.get('id') ?? '').trim();
    if (existingId) {
      const existing = await getCalendarEvent(parsed.clientEmail, existingId);
      if (!existing || existing.source !== 'admin') {
        return { ok: false, error: 'forbidden' };
      }
    }

    const payload: CalendarEvent = {
      kind: 'calendar_event',
      source: 'admin',
      date: parsed.date,
      title: parsed.title,
      time: parsed.time,
      notes: parsed.notes,
      ptSlotId: existingId
        ? (await getCalendarEvent(parsed.clientEmail, existingId))?.ptSlotId
        : undefined,
    };
    await upsertCalendarEvent(parsed.clientEmail, payload, existingId || undefined);
    revalidateAdminCalendar();
    return { ok: true, at: Date.now() };
  } catch (err) {
    console.error('[adminSaveCalendarEventAction]', err);
    return { ok: false, error: 'save' };
  }
}

export async function adminDeleteCalendarEventAction(
  _prev: AdminCalendarMutationState,
  formData: FormData,
): Promise<AdminCalendarMutationState> {
  await requireAdmin();
  try {
    const clientEmail = String(formData.get('clientEmail') ?? '').trim();
    const eventId = String(formData.get('id') ?? '').trim();
    if (!clientEmail || !eventId) return { ok: false, error: 'missing' };

    const existing = await getCalendarEvent(clientEmail, eventId);
    if (!existing || existing.source !== 'admin') {
      return { ok: false, error: 'forbidden' };
    }

    if (existing.ptSlotId) {
      const slot = await getPtSlot(existing.ptSlotId);
      if (slot?.status === 'booked') {
        await updatePtSlot(slot.id, {
          kind: 'pt_slot',
          date: slot.date,
          time: slot.time,
          status: 'available',
        });
      }
    }

    await removeCalendarEvent(clientEmail, eventId);
    revalidateAdminCalendar();
    return { ok: true, at: Date.now() };
  } catch (err) {
    console.error('[adminDeleteCalendarEventAction]', err);
    return { ok: false, error: 'delete' };
  }
}

function readPersonalCalendarForm(formData: FormData) {
  const date = String(formData.get('date') ?? '').trim();
  const personName = String(formData.get('personName') ?? formData.get('title') ?? '').trim();
  if (!isValidDateString(date) || !personName) return null;
  const trainingType = String(formData.get('trainingType') ?? '').trim().slice(0, 120) || undefined;
  const paidRaw = String(formData.get('paid') ?? '').trim();
  const packageTotal = parseOptionalCount(String(formData.get('packageTotal') ?? ''), 1, 999);
  return {
    date,
    personName: personName.slice(0, 120),
    title: personName.slice(0, 120),
    time: normalizeTime(String(formData.get('time') ?? '')),
    notes: String(formData.get('notes') ?? '').trim().slice(0, 2000) || undefined,
    trainingType,
    paid: paidRaw === '1' || paidRaw === 'yes' || paidRaw === 'true',
    sessionsDone: parseOptionalCount(String(formData.get('sessionsDone') ?? ''), 0, 999) ?? (packageTotal ? 1 : undefined),
    packageTotal,
  };
}

function revalidatePersonalCalendar() {
  revalidatePath('/admin/moj-kalendarz');
  revalidateAdminSurfaces();
}

export async function getAdminPersonalCalendarEvents(monthParam?: string): Promise<CalendarEventView[]> {
  await requireAdmin();
  const history = await listCalendarEvents(YULIA_PERSONAL_CALENDAR_OWNER);
  if (!monthParam) return history;
  const { year, month } = parseMonthParam(monthParam);
  const { from, to } = monthBounds(year, month);
  return history.filter((event) => event.date >= from && event.date <= to);
}

export async function getAdminPersonalCalendarHistory(): Promise<CalendarEventView[]> {
  await requireAdmin();
  return listCalendarEvents(YULIA_PERSONAL_CALENDAR_OWNER);
}

export async function adminSavePersonalCalendarEventAction(
  _prev: AdminCalendarMutationState,
  formData: FormData,
): Promise<AdminCalendarMutationState> {
  await requireAdmin();
  try {
    const parsed = readPersonalCalendarForm(formData);
    if (!parsed) return { ok: false, error: 'missing' };

    const existingId = String(formData.get('id') ?? '').trim();
    if (existingId) {
      const existing = await getCalendarEvent(YULIA_PERSONAL_CALENDAR_OWNER, existingId);
      if (!existing) return { ok: false, error: 'forbidden' };
    }

    const payload: CalendarEvent = {
      kind: 'calendar_event',
      source: 'admin',
      date: parsed.date,
      title: parsed.title,
      time: parsed.time,
      notes: parsed.notes,
      personName: parsed.personName,
      trainingType: parsed.trainingType,
      paid: parsed.paid,
      sessionsDone: parsed.sessionsDone,
      packageTotal: parsed.packageTotal,
    };
    await upsertCalendarEvent(YULIA_PERSONAL_CALENDAR_OWNER, payload, existingId || undefined);
    revalidatePersonalCalendar();
    return { ok: true, at: Date.now() };
  } catch (err) {
    console.error('[adminSavePersonalCalendarEventAction]', err);
    return { ok: false, error: 'save' };
  }
}

export async function adminDeletePersonalCalendarEventAction(
  _prev: AdminCalendarMutationState,
  formData: FormData,
): Promise<AdminCalendarMutationState> {
  await requireAdmin();
  try {
    const eventId = String(formData.get('id') ?? '').trim();
    if (!eventId) return { ok: false, error: 'missing' };

    const existing = await getCalendarEvent(YULIA_PERSONAL_CALENDAR_OWNER, eventId);
    if (!existing) return { ok: false, error: 'forbidden' };

    await removeCalendarEvent(YULIA_PERSONAL_CALENDAR_OWNER, eventId);
    revalidatePersonalCalendar();
    return { ok: true, at: Date.now() };
  } catch (err) {
    console.error('[adminDeletePersonalCalendarEventAction]', err);
    return { ok: false, error: 'delete' };
  }
}

function revalidatePtBooking() {
  revalidateAdminSurfaces();
  revalidatePath('/konto/kalendarz');
  revalidatePath('/konto');
}

function revalidateChatPermission() {
  revalidateAdminSurfaces();
  revalidatePath('/konto');
  revalidatePath('/konto/trener');
}

export async function getAdminPtSlots(monthParam?: string): Promise<PtSlotView[]> {
  await requireAdmin();
  const { year, month } = parseMonthParam(monthParam);
  const { from, to } = monthBounds(year, month);
  return resolveSlotBookerNames(await listPtSlots(from, to));
}

export async function getAdminPtSlotsForDate(date: string): Promise<PtSlotView[]> {
  await requireAdmin();
  if (!isValidDateString(date)) return [];
  return resolveSlotBookerNames(await listPtSlots(date, date));
}

export async function getAdminUpcomingBookedSlots(limit = 8): Promise<PtSlotView[]> {
  await requireAdmin();
  const today = todayLocal();
  const slots = await resolveSlotBookerNames(await listPtSlots(today, shiftDate(today, 21)));
  const upcoming = slots
    .filter((slot) => slot.status === 'booked' && !isSlotInPast(slot.date, slot.time))
    .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
  const todayUpcoming = upcoming.filter((slot) => slot.date === today);
  return (todayUpcoming.length > 0 ? todayUpcoming : upcoming).slice(0, Math.max(1, limit));
}

export type AdminSlotRangeMutationState = {
  ok: boolean;
  error?: string;
  message?: string;
  created?: number;
  conflicts?: SlotRangeConflict[];
  at?: number;
};

export async function adminSetBookingPermissionAction(formData: FormData) {
  await requireAdmin();
  const clientEmail = String(formData.get('clientEmail') ?? '').trim();
  if (!clientEmail || clientEmail === PT_SLOTS_OWNER) return;
  const enabled = String(formData.get('enabled') ?? '') === '1';
  await setBookingPermission(clientEmail, enabled);
  revalidatePtBooking();
}

export async function adminSetChatPermissionAction(formData: FormData) {
  await requireAdmin();
  const clientEmail = String(formData.get('clientEmail') ?? '').trim();
  if (!clientEmail || clientEmail === PT_SLOTS_OWNER) return;
  const enabled = String(formData.get('enabled') ?? '') === '1';
  await setChatPermission(clientEmail, enabled);
  revalidateChatPermission();
}

export async function adminCreatePtSlotAction(
  _prev: AdminCalendarMutationState,
  formData: FormData,
): Promise<AdminCalendarMutationState> {
  await requireAdmin();
  try {
    const date = String(formData.get('date') ?? '').trim();
    const time = normalizeTime(String(formData.get('time') ?? ''));
    if (!isValidDateString(date) || !time) return { ok: false, error: 'missing' };
    if (await findSlotAt(date, time)) return { ok: false, error: 'duplicate' };

    await createPtSlot(date, time);
    revalidatePtBooking();
    return { ok: true, at: Date.now() };
  } catch (err) {
    console.error('[adminCreatePtSlotAction]', err);
    return { ok: false, error: 'save' };
  }
}

export async function adminCreatePtSlotRangeAction(
  _prev: AdminSlotRangeMutationState,
  formData: FormData,
): Promise<AdminSlotRangeMutationState> {
  await requireAdmin();
  try {
    const date = String(formData.get('date') ?? '').trim();
    const from = normalizeTime(String(formData.get('from') ?? ''));
    const to = normalizeTime(String(formData.get('to') ?? ''));
    const duration = Number(String(formData.get('duration') ?? ''));

    if (!isValidDateString(date) || !from || !to) {
      return { ok: false, error: 'missing', message: 'Uzupełnij datę i godziny.' };
    }

    const planned = buildAvailabilityTimes(from, to, duration);
    if (!planned.ok) {
      if (planned.error === 'range') {
        return { ok: false, error: 'range', message: 'Godzina „Do” musi być później niż „Od”.' };
      }
      if (planned.error === 'duration') {
        return {
          ok: false,
          error: 'duration',
          message: 'Wybrany interwał nie mieści się w tym zakresie.',
        };
      }
      return { ok: false, error: 'missing', message: 'Uzupełnij datę i godziny.' };
    }

    const existing = await listPtSlots(date, date);
    const conflicts = findSlotRangeConflicts(planned.times, existing, duration);
    if (conflicts.length > 0) {
      return {
        ok: false,
        error: 'conflict',
        conflicts,
        message: formatConflictMessage(conflicts),
      };
    }

    for (const time of planned.times) {
      if (await findSlotAt(date, time)) {
        return {
          ok: false,
          error: 'conflict',
          conflicts: [{ time, status: 'available' }],
          message: formatConflictMessage([{ time, status: 'available' }]),
        };
      }
    }

    for (const time of planned.times) {
      await createPtSlot(date, time);
    }

    revalidatePtBooking();
    return { ok: true, created: planned.times.length, at: Date.now() };
  } catch (err) {
    console.error('[adminCreatePtSlotRangeAction]', err);
    return { ok: false, error: 'save', message: 'Nie udało się dodać terminów. Spróbuj ponownie.' };
  }
}

export async function adminDeletePtSlotAction(
  _prev: AdminCalendarMutationState,
  formData: FormData,
): Promise<AdminCalendarMutationState> {
  await requireAdmin();
  try {
    const slotId = String(formData.get('id') ?? '').trim();
    if (!slotId) return { ok: false, error: 'missing' };

    const slot = await getPtSlot(slotId);
    if (!slot) return { ok: false, error: 'missing' };
    if (slot.status === 'booked') return { ok: false, error: 'booked', at: Date.now() };

    await removePtSlot(slotId);
    revalidatePtBooking();
    return { ok: true, at: Date.now() };
  } catch (err) {
    console.error('[adminDeletePtSlotAction]', err);
    return { ok: false, error: 'delete' };
  }
}

export async function adminDeleteAvailablePtSlotsOnDateAction(
  _prev: AdminCalendarMutationState,
  formData: FormData,
): Promise<AdminCalendarMutationState> {
  await requireAdmin();
  try {
    const date = String(formData.get('date') ?? '').trim();
    if (!isValidDateString(date)) return { ok: false, error: 'missing' };

    const available = (await listPtSlots(date, date)).filter((slot) => slot.status === 'available');
    if (available.length === 0) return { ok: false, error: 'missing' };

    for (const slot of available) {
      await removePtSlot(slot.id);
    }

    revalidatePtBooking();
    return { ok: true, at: Date.now() };
  } catch (err) {
    console.error('[adminDeleteAvailablePtSlotsOnDateAction]', err);
    return { ok: false, error: 'delete' };
  }
}

export async function adminReleasePtSlotAction(
  _prev: AdminCalendarMutationState,
  formData: FormData,
): Promise<AdminCalendarMutationState> {
  await requireAdmin();
  try {
    const slotId = String(formData.get('id') ?? '').trim();
    if (!slotId) return { ok: false, error: 'missing' };

    const slot = await getPtSlot(slotId);
    if (!slot || slot.status !== 'booked') return { ok: false, error: 'missing' };

    if (slot.bookedBy && slot.bookingEventId) {
      await removeCalendarEvent(slot.bookedBy, slot.bookingEventId);
    }
    await updatePtSlot(slot.id, {
      kind: 'pt_slot',
      date: slot.date,
      time: slot.time,
      status: 'available',
    });

    try {
      const clientEmail = slot.bookedBy;
      if (clientEmail) {
        const clientName = slot.bookedByName?.trim() || clientEmail;
        const clientLine =
          clientName !== clientEmail ? `${clientName} (${clientEmail})` : clientEmail;
        await sendAdminTelegramNotification(
          `🚫 Trening PT odwołany przez trenerkę\n\nKlient: ${clientLine}\nData: ${slot.date}\nGodzina: ${slot.time}\nTyp: trening personalny`,
        );
      }
    } catch (err) {
      console.error('[adminReleasePtSlotAction] telegram notification failed', err);
    }

    revalidatePtBooking();
    return { ok: true, at: Date.now() };
  } catch (err) {
    console.error('[adminReleasePtSlotAction]', err);
    return { ok: false, error: 'delete' };
  }
}

export type AdminDeleteUserState = {
  ok: boolean;
  error?: string;
};

async function deletePrismaUserData(email: string) {
  const user = await prisma.user.findFirst({
    where: { email: { equals: email, mode: 'insensitive' } },
    select: { id: true },
  });
  if (!user) return;

  const attempts = await prisma.quizAttempt
    .findMany({ where: { userId: user.id }, select: { id: true } })
    .catch(() => [] as Array<{ id: string }>);
  const attemptIds = attempts.map((row) => row.id);
  if (attemptIds.length > 0) {
    await prisma.quizAttemptQuestion
      .deleteMany({ where: { attemptId: { in: attemptIds } } })
      .catch(() => undefined);
  }

  const userIds = [user.id, email];
  await Promise.allSettled([
    prisma.quizAttempt.deleteMany({ where: { userId: user.id } }),
    prisma.userQuizResult.deleteMany({ where: { userId: user.id } }),
    prisma.certificate.deleteMany({ where: { userId: user.id } }),
    prisma.moduleProgress.deleteMany({ where: { userId: user.id } }),
    prisma.foodEntry.deleteMany({ where: { userId: { in: userIds } } }),
    prisma.waterLog.deleteMany({ where: { userId: { in: userIds } } }),
  ]);

  await prisma.user.delete({ where: { id: user.id } });
}

export async function adminDeleteUserAction(
  _prev: AdminDeleteUserState,
  formData: FormData,
): Promise<AdminDeleteUserState> {
  const adminEmail = await requireAdmin();
  const clientEmail = String(formData.get('clientEmail') ?? '').trim();
  if (!clientEmail) return { ok: false, error: 'missing' };

  if (
    isAdminEmail(clientEmail) ||
    HIDDEN_ADMIN_USER_IDS.has(clientEmail) ||
    clientEmail.toLowerCase() === adminEmail.toLowerCase()
  ) {
    return { ok: false, error: 'forbidden' };
  }

  try {
    await releaseSlotsBookedBy(clientEmail);
    await deleteAllForUser(clientEmail);
    if (clientEmail !== clientEmail.toLowerCase()) {
      await deleteAllForUser(clientEmail.toLowerCase());
    }
    await deletePrismaUserData(clientEmail);
  } catch (err) {
    console.error('[adminDeleteUserAction]', err);
    return { ok: false, error: 'delete' };
  }

  revalidatePtBooking();
  revalidatePath('/konto');
  redirect('/admin');
}
