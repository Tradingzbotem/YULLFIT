import { listEntries, saveEntry } from '@/lib/db';

export const TELEGRAM_INBOUND_PROCESSED_OWNER = '__yullfit_telegram_inbound_processed__';

type TelegramInboundProcessedPayload = {
  kind: 'telegram_inbound_processed';
  telegramChatId: string;
  telegramMessageId: number;
  updateId: number;
  date: string;
  createdAt: string;
};

function todayLocal(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export async function isTelegramInboundProcessed(input: {
  telegramChatId: string;
  telegramMessageId: number;
  updateId: number;
}): Promise<boolean> {
  const rows = await listEntries<TelegramInboundProcessedPayload>(
    TELEGRAM_INBOUND_PROCESSED_OWNER,
    'relations',
    { order: 'desc' },
  );

  return rows.some((row) => {
    const payload = row.payload;
    if (payload?.kind !== 'telegram_inbound_processed') return false;
    if (Number(payload.updateId) === Number(input.updateId)) return true;
    return (
      String(payload.telegramChatId) === String(input.telegramChatId) &&
      Number(payload.telegramMessageId) === Number(input.telegramMessageId)
    );
  });
}

export async function markTelegramInboundProcessed(input: {
  telegramChatId: string;
  telegramMessageId: number;
  updateId: number;
}): Promise<void> {
  const createdAt = new Date().toISOString();
  const payload: TelegramInboundProcessedPayload = {
    kind: 'telegram_inbound_processed',
    telegramChatId: input.telegramChatId,
    telegramMessageId: input.telegramMessageId,
    updateId: input.updateId,
    date: todayLocal(),
    createdAt,
  };
  await saveEntry(TELEGRAM_INBOUND_PROCESSED_OWNER, 'relations', payload);
}