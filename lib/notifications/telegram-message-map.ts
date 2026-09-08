import { listEntries, saveEntry } from '@/lib/db';

export const TELEGRAM_MESSAGE_MAP_OWNER = '__yullfit_telegram_message_map__';

export type TelegramMessageMapKind = 'chat';

export type TelegramMessageMapping = {
  id: string;
  telegramChatId: string;
  telegramMessageId: number;
  userId: string;
  yullfitMessageId: string;
  kind: TelegramMessageMapKind;
  createdAt: string;
};

function todayLocal(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export async function saveTelegramMessageMapping(
  input: Omit<TelegramMessageMapping, 'id' | 'createdAt'> & { createdAt?: string },
): Promise<TelegramMessageMapping> {
  const createdAt = input.createdAt ?? new Date().toISOString();
  const payload = {
    telegramChatId: input.telegramChatId,
    telegramMessageId: input.telegramMessageId,
    userId: input.userId,
    yullfitMessageId: input.yullfitMessageId,
    kind: input.kind,
    date: todayLocal(),
    createdAt,
  };
  const saved = await saveEntry(TELEGRAM_MESSAGE_MAP_OWNER, 'relations', payload);
  return {
    id: saved.id,
    telegramChatId: payload.telegramChatId,
    telegramMessageId: payload.telegramMessageId,
    userId: payload.userId,
    yullfitMessageId: payload.yullfitMessageId,
    kind: payload.kind,
    createdAt,
  };
}

export async function findTelegramMessageMapping(
  telegramChatId: string,
  telegramMessageId: number,
): Promise<TelegramMessageMapping | null> {
  const rows = await listEntries<{
    telegramChatId?: string | number;
    telegramMessageId?: number | string;
    userId?: string;
    yullfitMessageId?: string;
    kind?: TelegramMessageMapKind;
    createdAt?: string;
  }>(TELEGRAM_MESSAGE_MAP_OWNER, 'relations', { order: 'desc' });

  const row = rows.find(
    (item) =>
      String(item.payload.telegramChatId) === String(telegramChatId) &&
      Number(item.payload.telegramMessageId) === Number(telegramMessageId),
  );
  if (!row) return null;

  const { userId, yullfitMessageId, kind, createdAt } = row.payload;
  if (typeof userId !== 'string' || typeof yullfitMessageId !== 'string' || kind !== 'chat') {
    return null;
  }

  return {
    id: row.id,
    telegramChatId: String(row.payload.telegramChatId),
    telegramMessageId: Number(row.payload.telegramMessageId),
    userId,
    yullfitMessageId,
    kind,
    createdAt: typeof createdAt === 'string' ? createdAt : row.created_at,
  };
}
