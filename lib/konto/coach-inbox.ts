import { listEntries, saveEntry, updateEntry } from '@/lib/db';
import { chatMessagePreview } from '@/lib/chat-attachment';
import type { Message } from '@/lib/schemas/konto';

export type UnreadCoachMessage = {
  id: string;
  preview: string;
  count: number;
};

type ChatSeenPayload = {
  kind: 'chat_seen';
  lastSeenCoachId: string;
  date: string;
};

const CHAT_SEEN_KIND = 'chat_seen';

function todayLocal(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

function clipPreview(text: string, max = 140): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= max) return normalized;
  return `${normalized.slice(0, max - 1).trimEnd()}…`;
}

function isChatSeen(payload: { kind?: string } | null | undefined): payload is ChatSeenPayload {
  return payload?.kind === CHAT_SEEN_KIND;
}

async function listChatSeen(userId: string) {
  const rows = await listEntries<{ kind?: string; lastSeenCoachId?: string; date?: string }>(userId, 'relations', {
    order: 'desc',
    limit: 40,
  });
  return rows.filter((row) => isChatSeen(row.payload));
}

export async function findUnreadCoachMessage(userId: string): Promise<UnreadCoachMessage | null> {
  if (!userId || userId === 'demo') return null;

  const [chat, seenRows] = await Promise.all([
    listEntries<Message>(userId, 'chat', { order: 'desc', limit: 40 }),
    listChatSeen(userId),
  ]);

  const seenIds = new Set(
    seenRows
      .map((row) => row.payload.lastSeenCoachId)
      .filter((id): id is string => Boolean(id)),
  );

  const coachMessages = chat.filter((row) => row.payload.from === 'coach' && chatMessagePreview(row.payload));
  const lastSeenIdx = coachMessages.findIndex((row) => seenIds.has(row.id) || seenIds.has(row.payload.id));
  const unreadCoach = lastSeenIdx === -1 ? coachMessages : coachMessages.slice(0, lastSeenIdx);
  const latestCoach = unreadCoach[0];
  const preview = latestCoach ? chatMessagePreview(latestCoach.payload) : '';
  if (!latestCoach || !preview) return null;

  return { id: latestCoach.id, preview: clipPreview(preview), count: unreadCoach.length };
}

export async function markCoachChatSeen(userId: string): Promise<void> {
  if (!userId || userId === 'demo') return;

  const [chat, seenRows] = await Promise.all([
    listEntries<Message>(userId, 'chat', { order: 'desc', limit: 40 }),
    listChatSeen(userId),
  ]);

  const latestCoach = chat.find((row) => row.payload.from === 'coach');
  if (!latestCoach) return;

  const payload: ChatSeenPayload = {
    kind: CHAT_SEEN_KIND,
    lastSeenCoachId: latestCoach.id,
    date: todayLocal(),
  };

  const existing = seenRows[0];
  if (existing?.payload.lastSeenCoachId === latestCoach.id) return;

  if (existing) {
    await updateEntry(userId, 'relations', existing.id, payload);
    return;
  }

  await saveEntry(userId, 'relations', payload);
}
