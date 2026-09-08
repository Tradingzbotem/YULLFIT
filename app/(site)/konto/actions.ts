'use server';

import { cache } from 'react';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { getEntry, listEntries, saveEntry, updateEntry } from '@/lib/db';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';
import type { BodyCard, BodySide, ClientBrief, Message } from '@/lib/schemas/konto';
import { chatAttachmentTelegramNote, chatMessagePreview, readChatAttachmentFromForm } from '@/lib/chat-attachment';
import { kcalFromFoodPayload } from '@/lib/foods/diary';
import { DEFAULT_NUTRITION_GOALS } from '@/lib/foods/nutrition-goals';
import {
  emptyBrief,
  MEASURE_FIELDS,
  normalizeBodyCard,
  numFromForm,
  sortBodyCards,
  type BodyCardListItem,
} from '@/lib/panel-card';
import {
  monthBounds,
  parseMonthParam,
  type CalendarEventView,
  type PtSlotView,
} from '@/lib/calendar';
import {
  listCalendarEvents,
  removeCalendarEvent,
  upsertCalendarEvent,
} from '@/lib/konto/calendar-store';
import {
  getBookingPermission,
  getPtSlot,
  listPtSlots,
  PT_SESSION_TITLE,
  slotCanBeCancelledByClient,
  slotIsBookable,
  updatePtSlot,
} from '@/lib/konto/pt-booking-store';
import { getChatPermission } from '@/lib/konto/chat-permission-store';
import {
  logBodyCardActivity,
  logBookingActivity,
  logBriefActivity,
  logUserChatActivity,
  resolveActorName,
} from '@/lib/admin/activity';
import {
  sendAdminTelegramNotification,
  sendAdminTelegramNotificationDeliveries,
} from '@/lib/notifications/telegram';
import { saveTelegramMessageMapping } from '@/lib/notifications/telegram-message-map';
import {
  findPanelTrainingNotices,
  findUpcomingPtBooking,
  type PanelTrainingNotices,
  type UpcomingTraining,
} from '@/lib/konto/upcoming-training';
import { findUnreadCoachMessage, markCoachChatSeen, type UnreadCoachMessage } from '@/lib/konto/coach-inbox';
import {
  findRecentBookingChanges,
  mapPanelNotifications,
  withoutDismissedNotifications,
  type PanelNotification,
} from '@/lib/konto/panel-notifications';
import { listDismissedNotificationIds } from '@/lib/konto/notification-dismiss-store';
import { resolvePanelHeaderUser } from '@/lib/konto/resolve-panel-user';
import { asPanelPhotoUrl, type PanelHeaderUser } from '@/lib/konto/panel-user';
import { isConsentChecked } from '@/lib/legal-versions';
import {
  getHealthConsentRecord,
  getHealthConsentStatus,
  grantHealthConsent,
  isHealthConsentValid,
  isNewHealthDataWrite,
  withdrawHealthConsent,
  type HealthConsentStatus,
} from '@/lib/health-consent';
import { prisma } from '@/lib/prisma';
import { hashPassword, MIN_PASSWORD_LENGTH, verifyPassword } from '@/lib/auth/password';

async function userId(): Promise<string> {
  const cookie = await cookies();
  return getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
}

async function listChat(limit = 50) {
  const id = await userId();
  return listEntries<Message>(id, 'chat', { order: 'desc', limit });
}

async function sendMessage(_prev: unknown, form: FormData) {
  const id = await userId();
  const text = String(form.get('text') ?? '').trim();
  const attachment = id && id !== 'demo' ? readChatAttachmentFromForm(form, id) : undefined;
  if (!text && !attachment) return { ok: false, issues: { formErrors: ['Pusty tekst'] } } as const;
  if (!id || id === 'demo') return { ok: false, error: 'forbidden' } as const;
  if (!(await getChatPermission(id))) return { ok: false, error: 'forbidden' } as const;

  const msg: Message = {
    id: `u_${Date.now()}`,
    date: new Date().toISOString().slice(0, 10),
    from: 'user',
    text,
    ...(attachment ? { attachment } : {}),
  };
  await saveEntry(id, 'chat', msg);

  const attachNote = attachment ? chatAttachmentTelegramNote(attachment) : '';
  const notifyText = [text, attachNote].filter(Boolean).join('\n\n');

  let senderName = id;
  if (id && id !== 'demo') {
    try {
      senderName = await resolveActorName(id);
      await logUserChatActivity({ email: id, name: senderName, text: notifyText, messageId: msg.id });
    } catch (err) {
      console.error('[sendMessage] activity log failed', err);
    }
  }

  try {
    const clientLine = senderName && senderName !== id ? `${senderName} (${id})` : id;
    const header = `💬 Nowa wiadomość YullFit\n\nKlient: ${clientLine}\n\n`;
    const telegramLimit = 4096;
    const available = Math.max(0, telegramLimit - header.length);
    const body =
      notifyText.length > available
        ? `${notifyText.slice(0, Math.max(0, available - 40))}\n\n[ucięte — pełna treść w panelu]`
        : notifyText;
    const deliveries = await sendAdminTelegramNotificationDeliveries(`${header}${body}`);
    await Promise.all(
      deliveries.map(async (delivery) => {
        try {
          await saveTelegramMessageMapping({
            telegramChatId: delivery.telegramChatId,
            telegramMessageId: delivery.telegramMessageId,
            userId: id,
            yullfitMessageId: msg.id,
            kind: 'chat',
          });
        } catch (err) {
          console.error('[sendMessage] telegram mapping failed', err);
        }
      }),
    );
  } catch (err) {
    console.error('[sendMessage] telegram notification failed', err);
  }

  try {
    await markCoachChatSeen(id);
  } catch (err) {
    console.error('[sendMessage] mark coach chat seen failed', err);
  }

  revalidatePath('/konto/trener');
  revalidatePath('/konto');
  revalidatePath('/admin');
  revalidatePath('/admin/wiadomosci');
  revalidatePath('/admin/klienci/wiadomosci');
  revalidatePath('/admin/aktywnosc');
  return { ok: true } as const;
}

function displayName(email: string, profileName?: string | null): string {
  const fromProfile = profileName?.trim();
  if (fromProfile && !/^yullfit user$/i.test(fromProfile)) {
    return fromProfile.split(/\s+/)[0] ?? fromProfile;
  }
  const local = email.split('@')[0] ?? '';
  if (!local || local === 'demo') return '';
  return local.charAt(0).toUpperCase() + local.slice(1);
}

export async function sendCoachMessage(formData: FormData) {
  await sendMessage(undefined, formData);
}

export async function listCoachMessages() {
  try {
    return await listChat(40);
  } catch {
    return [];
  }
}

export type PanelSnapshot = {
  email: string;
  name: string;
  coachNote: string | null;
};

export type PanelHomePreview = {
  upcoming: UpcomingTraining | null;
  todayCalories: number;
  targetCalories: number;
  lastWeightKg: number | null;
  lastMeasureDate: string | null;
  canBook: boolean;
};

export async function getUpcomingPtBooking(): Promise<UpcomingTraining | null> {
  try {
    return await findUpcomingPtBooking(await userId());
  } catch {
    return null;
  }
}

export const getPanelTrainingNotices = cache(async (): Promise<PanelTrainingNotices> => {
  try {
    return await findPanelTrainingNotices(await userId());
  } catch {
    return { upcoming: null, availableSlots: null };
  }
});

export const getUnreadCoachMessage = cache(async (): Promise<UnreadCoachMessage | null> => {
  try {
    const id = await userId();
    if (!id || id === 'demo') return null;
    if (!(await getChatPermission(id))) return null;
    return await findUnreadCoachMessage(id);
  } catch {
    return null;
  }
});

export const getPanelHeaderUser = cache(async (): Promise<PanelHeaderUser | null> => {
  try {
    const id = await userId();
    return await resolvePanelHeaderUser(id === 'demo' ? null : id);
  } catch {
    return null;
  }
});

export const getPanelNotifications = cache(async (): Promise<PanelNotification[]> => {
  try {
    const id = await userId();
    const [unreadCoachMessage, notices, bookingChanges, dismissedIds] = await Promise.all([
      getUnreadCoachMessage(),
      getPanelTrainingNotices(),
      findRecentBookingChanges(id),
      listDismissedNotificationIds(id),
    ]);
    return withoutDismissedNotifications(
      mapPanelNotifications({
        unreadCoachMessage,
        availableSlots: notices.availableSlots,
        bookingChanges,
      }),
      dismissedIds,
    );
  } catch {
    return [];
  }
});

export async function markCoachChatSeenAction() {
  try {
    await markCoachChatSeen(await userId());
    revalidatePath('/konto');
    revalidatePath('/konto/trener');
  } catch (err) {
    console.error('[markCoachChatSeenAction] failed', err);
  }
}

export type ChangePasswordState = {
  ok: boolean;
  error?: 'demo' | 'missing' | 'weak' | 'mismatch' | 'same' | 'wrong' | 'save';
  at?: number;
};

export async function changePasswordAction(
  _prev: ChangePasswordState,
  formData: FormData,
): Promise<ChangePasswordState> {
  const email = await userId();
  if (!email || email === 'demo') {
    return { ok: false, error: 'demo', at: Date.now() };
  }

  const currentPassword = String(formData.get('currentPassword') ?? '');
  const newPassword = String(formData.get('newPassword') ?? '');
  const confirmPassword = String(formData.get('confirmPassword') ?? '');

  if (!currentPassword || !newPassword || !confirmPassword) {
    return { ok: false, error: 'missing', at: Date.now() };
  }
  if (newPassword.length < MIN_PASSWORD_LENGTH) {
    return { ok: false, error: 'weak', at: Date.now() };
  }
  if (newPassword !== confirmPassword) {
    return { ok: false, error: 'mismatch', at: Date.now() };
  }
  if (newPassword === currentPassword) {
    return { ok: false, error: 'same', at: Date.now() };
  }

  try {
    const user = await prisma.user.findFirst({
      where: { email },
      select: { id: true, passwordHash: true },
    });
    if (!user) {
      return { ok: false, error: 'save', at: Date.now() };
    }

    const currentOk = await verifyPassword(currentPassword, user.passwordHash);
    if (!currentOk) {
      return { ok: false, error: 'wrong', at: Date.now() };
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: await hashPassword(newPassword) },
    });
    return { ok: true, at: Date.now() };
  } catch (err) {
    console.error('[changePasswordAction]', err);
    return { ok: false, error: 'save', at: Date.now() };
  }
}

export type SaveAvatarState = {
  ok: boolean;
  photoUrl?: string | null;
  error?: 'demo' | 'invalid' | 'save';
  at?: number;
};

async function upsertProfilePhoto(userId: string, photoUrl: string | null): Promise<void> {
  const rows = await listEntries<Record<string, unknown>>(userId, 'profile', { order: 'desc', limit: 1 });
  const existing = rows[0];
  const next: Record<string, unknown> = { ...(existing?.payload ?? {}) };
  if (photoUrl) next.photoUrl = photoUrl;
  else delete next.photoUrl;

  if (existing) {
    await updateEntry(userId, 'profile', existing.id, next);
    return;
  }

  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  await saveEntry(userId, 'profile', { ...next, date: local.toISOString().slice(0, 10) });
}

function revalidateAvatarSurfaces() {
  revalidatePath('/konto');
  revalidatePath('/konto/ustawienia');
}

export async function savePanelAvatarAction(photoUrl: string): Promise<SaveAvatarState> {
  const email = await userId();
  if (!email || email === 'demo') {
    return { ok: false, error: 'demo', at: Date.now() };
  }

  const safeUrl = asPanelPhotoUrl(photoUrl);
  if (!safeUrl) {
    return { ok: false, error: 'invalid', at: Date.now() };
  }

  const encoded = encodeURIComponent(email);
  const ownsRelative =
    safeUrl.startsWith(`/uploads/${encoded}/`) || safeUrl.startsWith(`/uploads/${email}/`);
  if (safeUrl.startsWith('/uploads/') && !ownsRelative) {
    return { ok: false, error: 'invalid', at: Date.now() };
  }

  try {
    await upsertProfilePhoto(email, safeUrl);
    revalidateAvatarSurfaces();
    return { ok: true, photoUrl: safeUrl, at: Date.now() };
  } catch (err) {
    console.error('[savePanelAvatarAction]', err);
    return { ok: false, error: 'save', at: Date.now() };
  }
}

export async function removePanelAvatarAction(): Promise<SaveAvatarState> {
  const email = await userId();
  if (!email || email === 'demo') {
    return { ok: false, error: 'demo', at: Date.now() };
  }

  try {
    await upsertProfilePhoto(email, null);
    revalidateAvatarSurfaces();
    return { ok: true, photoUrl: null, at: Date.now() };
  } catch (err) {
    console.error('[removePanelAvatarAction]', err);
    return { ok: false, error: 'save', at: Date.now() };
  }
}

export const getPanelHomePreview = cache(async (): Promise<PanelHomePreview> => {
  const empty: PanelHomePreview = {
    upcoming: null,
    todayCalories: 0,
    targetCalories: DEFAULT_NUTRITION_GOALS.calories,
    lastWeightKg: null,
    lastMeasureDate: null,
    canBook: false,
  };

  try {
    const id = await userId();
    if (!id || id === 'demo') return empty;

    const today = todayLocal();
    const [notices, canBook, foods, measureRows] = await Promise.all([
      findPanelTrainingNotices(id),
      getBookingPermission(id),
      listEntries<unknown>(id, 'foods', { from: today, to: today, order: 'desc', limit: 8 }),
      listEntries<BodyCard>(id, 'measures', { order: 'desc', limit: 40 }),
    ]);

    const seenFoodDays = new Set<string>();
    let todayCalories = 0;
    for (const row of foods) {
      if (seenFoodDays.has(row.date)) continue;
      seenFoodDays.add(row.date);
      todayCalories = Math.round(kcalFromFoodPayload(row.payload));
      break;
    }

    const cards = sortBodyCards(
      measureRows
        .filter((row) => row.payload?.kind === 'body_card')
        .map((row) => ({
          id: row.id,
          createdAt: row.created_at,
          card: normalizeBodyCard(row.payload),
        })),
    );
    const lastWithWeight = cards.find((item) => typeof item.card.measures?.weightKg === 'number');

    return {
      upcoming: notices.upcoming,
      todayCalories,
      targetCalories: DEFAULT_NUTRITION_GOALS.calories,
      lastWeightKg: lastWithWeight?.card.measures?.weightKg ?? null,
      lastMeasureDate: lastWithWeight?.card.date || null,
      canBook,
    };
  } catch {
    return empty;
  }
});

export async function getPanelSnapshot(): Promise<PanelSnapshot> {
  const id = await userId();
  const empty: PanelSnapshot = {
    email: id === 'demo' ? '' : id,
    name: '',
    coachNote: null,
  };

  try {
    const [profile, chat] = await Promise.all([
      listEntries<{ name?: string }>(id, 'profile', { order: 'desc', limit: 1 }),
      listEntries<Message>(id, 'chat', { order: 'desc', limit: 12 }),
    ]);
    const coach = chat.find((row) => row.payload.from === 'coach');
    return {
      ...empty,
      name: displayName(id, profile[0]?.payload?.name),
      coachNote: coach ? chatMessagePreview(coach.payload) || null : null,
    };
  } catch {
    return empty;
  }
}

function todayLocal(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export type BodyCardsSnapshot = {
  name: string;
  cards: BodyCardListItem[];
};

export async function getBodyCards(): Promise<BodyCardsSnapshot> {
  try {
    const id = await userId();
    const [rows, profile] = await Promise.all([
      listEntries<BodyCard>(id, 'measures', { order: 'desc', limit: 200 }),
      listEntries<{ name?: string }>(id, 'profile', { order: 'desc', limit: 1 }),
    ]);
    const name = displayName(id, profile[0]?.payload?.name);
    const cards = sortBodyCards(
      rows
        .filter((row) => row.payload?.kind === 'body_card')
        .map((row) => ({
          id: row.id,
          createdAt: row.created_at,
          card: normalizeBodyCard(row.payload, name),
        })),
    );
    return { name, cards };
  } catch {
    return { name: '', cards: [] };
  }
}

function readMeasures(form: FormData): BodySide {
  const measures: BodySide = {};
  for (const field of MEASURE_FIELDS) {
    const value = numFromForm(form, `measures.${field.key}`);
    if (value != null) measures[field.key] = value;
  }
  return measures;
}

export type BodyCardSaveState = {
  ok: boolean;
  error?: string;
  at?: number;
  id?: string;
};

export async function saveBodyCardAction(
  _prev: BodyCardSaveState,
  formData: FormData,
): Promise<BodyCardSaveState> {
  try {
    const id = await userId();
    const entryId = String(formData.get('entryId') ?? '').trim();
    const date = String(formData.get('date') ?? '').trim() || todayLocal();
    const payload: BodyCard = {
      kind: 'body_card',
      date,
      name: String(formData.get('name') ?? '').trim() || undefined,
      measures: readMeasures(formData),
      photos: {
        front: String(formData.get('photoUrls.front') ?? '').trim() || undefined,
        right: String(formData.get('photoUrls.right') ?? '').trim() || undefined,
        back: String(formData.get('photoUrls.back') ?? '').trim() || undefined,
        left: String(formData.get('photoUrls.left') ?? '').trim() || undefined,
      },
    };

    if (entryId) {
      const existing = await getEntry<BodyCard>(id, 'measures', entryId);
      if (existing?.payload?.kind === 'body_card') {
        await updateEntry(id, 'measures', entryId, payload);
        if (id && id !== 'demo') {
          try {
            await logBodyCardActivity({
              email: id,
              name: payload.name || (await resolveActorName(id)),
              entryId,
              updated: true,
            });
          } catch (err) {
            console.error('[saveBodyCardAction] activity log failed', err);
          }
        }
        revalidateBodyCardPaths();
        return { ok: true, at: Date.now(), id: entryId };
      }
    }

    const saved = await saveEntry(id, 'measures', payload);
    if (id && id !== 'demo') {
      try {
        await logBodyCardActivity({
          email: id,
          name: payload.name || (await resolveActorName(id)),
          entryId: saved.id,
        });
      } catch (err) {
        console.error('[saveBodyCardAction] activity log failed', err);
      }
    }
    revalidateBodyCardPaths();
    return { ok: true, at: Date.now(), id: saved.id };
  } catch (err) {
    console.error('[saveBodyCardAction]', err);
    return { ok: false, error: 'Nie udało się zapisać karty. Spróbuj ponownie za chwilę.' };
  }
}

function revalidateBodyCardPaths() {
  revalidatePath('/konto');
  revalidatePath('/konto/wymiary');
  revalidatePath('/admin');
  revalidatePath('/admin/wymiary');
  revalidatePath('/admin/zdjecia');
  revalidatePath('/admin/aktywnosc');
}

export async function getClientBrief(): Promise<ClientBrief> {
  try {
    const id = await userId();
    const rows = await listEntries<ClientBrief>(id, 'notes', { order: 'desc', limit: 20 });
    return rows.find((row) => row.payload.kind === 'brief')?.payload ?? emptyBrief();
  } catch {
    return emptyBrief();
  }
}

export type BriefSaveState = {
  ok: boolean;
  error?: string;
  at?: number;
  goalsSaved?: boolean;
};

export async function getClientHealthConsent(): Promise<HealthConsentStatus> {
  try {
    return await getHealthConsentStatus(await userId());
  } catch {
    return { granted: false, grantedAt: null, version: null };
  }
}

function revalidateBriefPaths() {
  revalidatePath('/konto');
  revalidatePath('/konto/wymiary');
  revalidatePath('/admin');
  revalidatePath('/admin/cele');
  revalidatePath('/admin/aktywnosc');
}

async function persistClientBrief(id: string, goals: string, restrictions: string) {
  const payload: ClientBrief = {
    kind: 'brief',
    date: todayLocal(),
    goals,
    restrictions,
  };
  await saveEntry(id, 'notes', payload);
  if (id && id !== 'demo') {
    try {
      await logBriefActivity({ email: id, name: await resolveActorName(id) });
    } catch (err) {
      console.error('[saveClientBriefAction] activity log failed', err);
    }
  }
  revalidateBriefPaths();
}

export async function saveClientBriefAction(
  _prev: BriefSaveState,
  formData: FormData,
): Promise<BriefSaveState> {
  try {
    const id = await userId();
    const goals = String(formData.get('goals') ?? '').trim();
    const restrictions = String(formData.get('restrictions') ?? '').trim();
    const previous = await getClientBrief();
    const writingHealth = isNewHealthDataWrite(restrictions, previous.restrictions);

    if (writingHealth) {
      if (isConsentChecked(formData.get('healthConsent'))) {
        await grantHealthConsent(id);
      }
      const consent = await getHealthConsentRecord(id);
      if (!isHealthConsentValid(consent)) {
        const goalsChanged = goals !== previous.goals.trim();
        if (goalsChanged) {
          await persistClientBrief(id, goals, previous.restrictions);
        }
        return {
          ok: false,
          error: 'health_consent_required',
          at: Date.now(),
          goalsSaved: goalsChanged,
        };
      }
    }

    await persistClientBrief(id, goals, restrictions);
    return { ok: true, at: Date.now() };
  } catch (err) {
    console.error('[saveClientBriefAction]', err);
    return { ok: false, error: 'save' };
  }
}

export type HealthConsentActionState = {
  ok: boolean;
  error?: string;
  at?: number;
};

export async function withdrawHealthConsentAction(): Promise<HealthConsentActionState> {
  try {
    const id = await userId();
    const withdrawn = await withdrawHealthConsent(id);
    if (!withdrawn || withdrawn.granted) {
      return { ok: false, error: 'withdraw' };
    }
    revalidateBriefPaths();
    return { ok: true, at: Date.now() };
  } catch (err) {
    console.error('[withdrawHealthConsentAction]', err);
    return { ok: false, error: 'withdraw' };
  }
}

function revalidateCalendar() {
  revalidatePath('/konto/kalendarz');
  revalidatePath('/konto');
  revalidatePath('/admin');
  revalidatePath('/admin/terminy');
  revalidatePath('/admin/kalendarz');
  revalidatePath('/admin/aktywnosc');
}

export async function getMonthCalendarEvents(monthParam?: string): Promise<CalendarEventView[]> {
  try {
    const id = await userId();
    const { year, month } = parseMonthParam(monthParam);
    const { from, to } = monthBounds(year, month);
    const events = await listCalendarEvents(id, from, to);
    return events.filter((event) => Boolean(event.ptSlotId));
  } catch {
    return [];
  }
}

export type CalendarMutationState = {
  ok: boolean;
  error?: string;
  at?: number;
};

export async function getCanBookPersonalTraining(): Promise<boolean> {
  try {
    const id = await userId();
    if (!id || id === 'demo') return false;
    return await getBookingPermission(id);
  } catch {
    return false;
  }
}

export const getCanChatWithYuliia = cache(async (): Promise<boolean> => {
  try {
    const id = await userId();
    if (!id || id === 'demo') return false;
    return await getChatPermission(id);
  } catch {
    return false;
  }
});

export async function getAvailablePtSlotsForMonth(monthParam?: string): Promise<PtSlotView[]> {
  try {
    const id = await userId();
    if (!id || id === 'demo') return [];
    const allowed = await getBookingPermission(id);
    if (!allowed) return [];

    const { year, month } = parseMonthParam(monthParam);
    const { from, to } = monthBounds(year, month);
    const slots = await listPtSlots(from, to);
    return slots.filter(slotIsBookable);
  } catch {
    return [];
  }
}

async function clientDisplayName(email: string): Promise<string> {
  const profile = await listEntries<{ name?: string }>(email, 'profile', { order: 'desc', limit: 1 });
  return profile[0]?.payload?.name?.trim() || email;
}

export async function bookPtSlotAction(
  _prev: CalendarMutationState,
  formData: FormData,
): Promise<CalendarMutationState> {
  try {
    const id = await userId();
    if (!id || id === 'demo') return { ok: false, error: 'forbidden' };
    if (!(await getBookingPermission(id))) return { ok: false, error: 'forbidden' };

    const slotId = String(formData.get('id') ?? '').trim();
    if (!slotId) return { ok: false, error: 'missing' };

    const slot = await getPtSlot(slotId);
    if (!slot) return { ok: false, error: 'missing' };
    if (!slotIsBookable(slot)) {
      return { ok: false, error: slot.status === 'booked' ? 'taken' : 'past' };
    }

    const bookedByName = await clientDisplayName(id);
    const reserved = await updatePtSlot(slot.id, {
      kind: 'pt_slot',
      date: slot.date,
      time: slot.time,
      status: 'booked',
      bookedBy: id,
      bookedByName,
    });
    if (!reserved || reserved.bookedBy !== id) {
      return { ok: false, error: 'taken' };
    }

    try {
      const event = await upsertCalendarEvent(id, {
        kind: 'calendar_event',
        source: 'admin',
        date: slot.date,
        time: slot.time,
        title: PT_SESSION_TITLE,
        ptSlotId: slot.id,
      });

      await updatePtSlot(slot.id, {
        kind: 'pt_slot',
        date: slot.date,
        time: slot.time,
        status: 'booked',
        bookedBy: id,
        bookedByName,
        bookingEventId: event.id,
      });
    } catch (err) {
      await updatePtSlot(slot.id, {
        kind: 'pt_slot',
        date: slot.date,
        time: slot.time,
        status: 'available',
      });
      throw err;
    }

    try {
      await logBookingActivity({
        email: id,
        name: bookedByName,
        date: slot.date,
        time: slot.time,
        slotId: slot.id,
      });
    } catch (err) {
      console.error('[bookPtSlotAction] activity log failed', err);
    }

    try {
      const clientLine =
        bookedByName && bookedByName !== id ? `${bookedByName} (${id})` : id;
      await sendAdminTelegramNotification(
        `📅 Nowa rezerwacja YullFit\n\nKlient: ${clientLine}\nData: ${slot.date}\nGodzina: ${slot.time}\nTyp: trening personalny`,
      );
    } catch (err) {
      console.error('[bookPtSlotAction] telegram notification failed', err);
    }

    revalidateCalendar();
    return { ok: true, at: Date.now() };
  } catch (err) {
    console.error('[bookPtSlotAction]', err);
    return { ok: false, error: 'save' };
  }
}

export async function cancelPtSlotAction(
  _prev: CalendarMutationState,
  formData: FormData,
): Promise<CalendarMutationState> {
  try {
    const id = await userId();
    if (!id || id === 'demo') return { ok: false, error: 'forbidden' };
    if (!(await getBookingPermission(id))) return { ok: false, error: 'forbidden' };

    const slotId = String(formData.get('id') ?? formData.get('ptSlotId') ?? '').trim();
    if (!slotId) return { ok: false, error: 'missing' };

    const slot = await getPtSlot(slotId);
    if (!slot || slot.status !== 'booked' || slot.bookedBy !== id) {
      return { ok: false, error: 'forbidden' };
    }
    if (!slotCanBeCancelledByClient(slot)) {
      return { ok: false, error: 'too_late' };
    }

    if (slot.bookingEventId) {
      await removeCalendarEvent(id, slot.bookingEventId);
    }
    await updatePtSlot(slot.id, {
      kind: 'pt_slot',
      date: slot.date,
      time: slot.time,
      status: 'available',
    });

    const bookedByName = await clientDisplayName(id);
    try {
      await logBookingActivity({
        email: id,
        name: bookedByName,
        date: slot.date,
        time: slot.time,
        slotId: slot.id,
        cancelled: true,
      });
    } catch (err) {
      console.error('[cancelPtSlotAction] activity log failed', err);
    }

    try {
      const clientLine =
        bookedByName && bookedByName !== id ? `${bookedByName} (${id})` : id;
      await sendAdminTelegramNotification(
        `🚫 Odwołanie treningu YullFit\n\nKlient: ${clientLine}\nData: ${slot.date}\nGodzina: ${slot.time}\nTyp: trening personalny`,
      );
    } catch (err) {
      console.error('[cancelPtSlotAction] telegram notification failed', err);
    }

    revalidateCalendar();
    return { ok: true, at: Date.now() };
  } catch (err) {
    console.error('[cancelPtSlotAction]', err);
    return { ok: false, error: 'delete' };
  }
}
