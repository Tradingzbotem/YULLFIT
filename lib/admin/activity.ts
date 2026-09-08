import { listEntries, type DbRecord } from '@/lib/db';
import { chatMessagePreview } from '@/lib/chat-attachment';
import type { Message } from '@/lib/schemas/konto';
import {
  ADMIN_ACTIVITY_OWNER,
  activityActorHref,
  activityContactHref,
  clipText,
  type AdminActivityMeta,
  type AdminActivityType,
  type AdminInboxItem,
} from '@/lib/admin/activity-model';
import { ADMIN_CLIENT_CHAT_PATH } from '@/lib/admin/paths';
import { listStoredActivities } from '@/lib/admin/activity-store';
import {
  deleteActivitiesBySourceId,
  logAdminActivity,
  markActivitiesReadBySourcePrefix,
  markActivityRead,
  markAllActivitiesRead,
} from '@/lib/admin/activity-actions';
import { PT_SLOTS_OWNER } from '@/lib/konto/pt-booking-store';
import { YULIA_PERSONAL_CALENDAR_OWNER } from '@/lib/admin/personal-calendar-store';

export { ADMIN_ACTIVITY_OWNER };
export type { AdminActivityMeta, AdminActivityType, AdminInboxItem };

export const HIDDEN_ADMIN_USER_IDS = new Set([
  PT_SLOTS_OWNER,
  YULIA_PERSONAL_CALENDAR_OWNER,
  ADMIN_ACTIVITY_OWNER,
  'public',
]);

type PublicLeadNote = {
  type?: string;
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  program?: string;
  date?: string;
};

const PROGRAM_LABELS: Record<string, string> = {
  'indywidualny-trening': 'Indywidualny trening',
  'swiadome-odzywianie': 'Świadome odżywianie',
};

export { ACTIVITY_TYPE_LABELS, formatActivityWhen } from '@/lib/admin/activity-model';

function sortInbox(items: AdminInboxItem[]): AdminInboxItem[] {
  return [...items].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
}

function publicNoteToItem(row: DbRecord<PublicLeadNote>): AdminInboxItem | null {
  const type = row.payload?.type;
  if (type !== 'contact' && type !== 'order') return null;
  const name = row.payload.name?.trim() || 'Gość ze strony';
  const message = row.payload.message?.trim() || '';
  const program = row.payload.program ? PROGRAM_LABELS[row.payload.program] || row.payload.program : undefined;
  const isOrder = type === 'order';
  return {
    id: `synth-note-${row.id}`,
    kind: 'admin_activity',
    type: isOrder ? 'order' : 'contact',
    title: isOrder ? `Zamówienie: ${program || 'program'}` : `Wiadomość ze strony od ${name}`,
    summary: message ? clipText(message) : isOrder ? `${name} zostawiła dane do programu.` : `${name} napisała przez formularz kontaktu.`,
    actorName: name,
    actorEmail: row.payload.email?.trim() || undefined,
    href: isOrder ? '/admin/aktywnosc' : activityContactHref(`note:${row.id}`),
    read: false,
    date: row.payload.date || row.date,
    createdAt: row.created_at,
    sourceId: `note:${row.id}`,
    synthetic: true,
    meta: {
      phone: row.payload.phone,
      email: row.payload.email,
      message: message || undefined,
      program,
    },
  };
}

export async function collectAdminInbox(): Promise<AdminInboxItem[]> {
  const [stored, publicNotes] = await Promise.all([
    listStoredActivities(160),
    listEntries<PublicLeadNote>('public', 'notes', { order: 'desc', limit: 80 }),
  ]);
  const sourceIds = new Set(stored.map((item) => item.sourceId));
  const extras = publicNotes
    .map(publicNoteToItem)
    .filter((item): item is AdminInboxItem => item != null && !sourceIds.has(item.sourceId));
  return sortInbox([...stored, ...extras]);
}

export function filterContactInbox(items: AdminInboxItem[]): AdminInboxItem[] {
  return items.filter((item) => item.type === 'contact');
}

export async function collectContactInbox(): Promise<AdminInboxItem[]> {
  return filterContactInbox(await collectAdminInbox());
}

export async function getAdminInboxSnapshot() {
  const items = await collectAdminInbox();
  const unread = items.filter((item) => !item.read);
  const contactUnread = unread.filter((item) => item.type === 'contact');
  return {
    items,
    unread,
    unreadCount: unread.length,
    contactUnreadCount: contactUnread.length,
    latest: unread[0] ?? items[0] ?? null,
  };
}

export function mergeUnreadChatsIntoInbox(
  items: AdminInboxItem[],
  chats: Array<{ email: string; name: string | null; hasNewMessage: boolean; preview?: string; at?: string }>,
): AdminInboxItem[] {
  const sourceIds = new Set(items.map((item) => item.sourceId));
  const extras: AdminInboxItem[] = [];
  for (const chat of chats) {
    if (!chat.hasNewMessage) continue;
    const sourceId = `chat:${chat.email}:latest`;
    const already = items.some(
      (item) =>
        item.type === 'chat' &&
        !item.read &&
        (item.actorEmail === chat.email || item.sourceId.startsWith(`chat:${chat.email}:`)),
    );
    if (already || sourceIds.has(sourceId)) continue;
    extras.push({
      id: `synth-chat-${chat.email}`,
      kind: 'admin_activity',
      type: 'chat',
      title: `Nowa wiadomość od ${chat.name || chat.email}`,
      summary: chat.preview ? clipText(chat.preview) : 'Klientka napisała na czacie.',
      actorEmail: chat.email,
      actorName: chat.name || undefined,
      href: activityActorHref(ADMIN_CLIENT_CHAT_PATH, chat.email),
      read: false,
      date: (chat.at || new Date().toISOString()).slice(0, 10),
      createdAt: chat.at || new Date().toISOString(),
      sourceId,
      synthetic: true,
    });
  }
  return sortInbox([...items, ...extras]);
}

export async function persistSyntheticActivity(item: AdminInboxItem, read = true) {
  return logAdminActivity({
    type: item.type,
    title: item.title,
    summary: item.summary,
    actorEmail: item.actorEmail,
    actorName: item.actorName,
    href: item.href,
    sourceId: item.sourceId,
    meta: item.meta,
    read,
    createdAt: item.createdAt,
  });
}

export async function acknowledgeInboxItem(item: AdminInboxItem) {
  if (item.synthetic) {
    await persistSyntheticActivity({ ...item, read: true }, true);
    return;
  }
  await markActivityRead(item.id);
}

export async function acknowledgeChatForClient(email: string) {
  await markActivitiesReadBySourcePrefix(`chat:${email}:`);
}

export async function acknowledgeAllInboxItems(items: AdminInboxItem[]) {
  await markAllActivitiesRead();
  for (const item of items) {
    if (item.synthetic && !item.read) {
      await persistSyntheticActivity({ ...item, read: true }, true);
    }
  }
}

export async function logUserChatActivity(input: {
  email: string;
  name?: string | null;
  text: string;
  messageId: string;
}) {
  const actorName = input.name?.trim() || input.email;
  return logAdminActivity({
    type: 'chat',
    title: `Nowa wiadomość od ${actorName}`,
    summary: clipText(input.text),
    actorEmail: input.email,
    actorName,
    href: activityActorHref(ADMIN_CLIENT_CHAT_PATH, input.email),
    sourceId: `chat:${input.email}:${input.messageId}`,
    meta: { message: input.text, email: input.email },
  });
}

export async function logContactActivity(input: {
  noteId: string;
  name: string;
  phone?: string;
  email?: string;
  message: string;
}) {
  return logAdminActivity({
    type: 'contact',
    title: `Wiadomość ze strony od ${input.name}`,
    summary: clipText(input.message),
    actorName: input.name,
    actorEmail: input.email,
    href: activityContactHref(`note:${input.noteId}`),
    sourceId: `note:${input.noteId}`,
    meta: {
      phone: input.phone,
      email: input.email,
      message: input.message,
    },
  });
}

export async function logOrderActivity(input: {
  noteId: string;
  name: string;
  phone?: string;
  email?: string;
  message?: string;
  program: string;
}) {
  const program = PROGRAM_LABELS[input.program] || input.program;
  return logAdminActivity({
    type: 'order',
    title: `Zamówienie: ${program}`,
    summary: input.message?.trim()
      ? clipText(input.message)
      : `${input.name} zostawiła dane do programu ${program}.`,
    actorName: input.name,
    actorEmail: input.email,
    href: '/admin/aktywnosc',
    sourceId: `note:${input.noteId}`,
    meta: {
      phone: input.phone,
      email: input.email,
      message: input.message,
      program,
    },
  });
}

export async function logBookingActivity(input: {
  email: string;
  name?: string | null;
  date: string;
  time: string;
  slotId: string;
  cancelled?: boolean;
}) {
  const actorName = input.name?.trim() || input.email;
  const when = `${input.date} o ${input.time}`;
  const cancelled = Boolean(input.cancelled);
  return logAdminActivity({
    type: cancelled ? 'cancel' : 'booking',
    title: cancelled ? `${actorName} odwołała trening PT` : `${actorName} zarezerwowała trening PT`,
    summary: cancelled ? `Odwołany termin: ${when}` : `Nowy termin: ${when}`,
    actorEmail: input.email,
    actorName,
    href: '/admin/terminy',
    sourceId: `${cancelled ? 'cancel' : 'booking'}:${input.slotId}:${input.date}:${input.time}:${Date.now()}`,
    meta: {
      date: input.date,
      time: input.time,
      email: input.email,
      message: cancelled
        ? `${actorName} odwołała trening personalny ${when}.`
        : `${actorName} zarezerwowała trening personalny ${when}.`,
    },
  });
}

export async function removeActivitiesBySourceId(sourceId: string) {
  return deleteActivitiesBySourceId(sourceId);
}

export async function logBodyCardActivity(input: {
  email: string;
  name?: string | null;
  entryId: string;
  updated?: boolean;
}) {
  const actorName = input.name?.trim() || input.email;
  return logAdminActivity({
    type: 'body_card',
    title: input.updated ? `${actorName} zaktualizowała kartę wymiarów` : `${actorName} dodała kartę wymiarów`,
    summary: 'Nowe wymiary albo zdjęcia sylwetki w panelu klientki.',
    actorEmail: input.email,
    actorName,
    href: activityActorHref('/admin/wymiary', input.email),
    sourceId: `body:${input.email}:${input.entryId}:${input.updated ? 'upd' : 'new'}:${Date.now()}`,
  });
}

export async function logBriefActivity(input: { email: string; name?: string | null }) {
  const actorName = input.name?.trim() || input.email;
  return logAdminActivity({
    type: 'brief',
    title: `${actorName} zaktualizowała cele`,
    summary: 'Zmiana celów albo zastrzeżeń w karcie klientki.',
    actorEmail: input.email,
    actorName,
    href: activityActorHref('/admin/cele', input.email),
    sourceId: `brief:${input.email}:${Date.now()}`,
  });
}

export async function logRegisterActivity(input: {
  email: string;
  name?: string | null;
  phone?: string | null;
}) {
  const actorName = input.name?.trim() || input.email;
  return logAdminActivity({
    type: 'register',
    title: `Nowe konto: ${actorName}`,
    summary: input.email,
    actorEmail: input.email,
    actorName,
    href: activityActorHref('/admin', input.email),
    sourceId: `register:${input.email}`,
    meta: { email: input.email, phone: input.phone || undefined },
  });
}

export async function resolveActorName(email: string, fallback?: string | null) {
  if (fallback?.trim()) return fallback.trim();
  const profile = await listEntries<{ name?: string }>(email, 'profile', { order: 'desc', limit: 1 });
  return profile[0]?.payload?.name?.trim() || email;
}

export function previewFromChat(rows: DbRecord<Message>[]): string | undefined {
  const latest = rows[0];
  if (!latest || latest.payload.from !== 'user') return undefined;
  return chatMessagePreview(latest.payload) || undefined;
}
