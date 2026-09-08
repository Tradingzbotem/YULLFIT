import { after } from 'next/server';

export type TelegramDelivery = {
  telegramChatId: string;
  telegramMessageId: number;
};

function getTelegramChatIds(): string[] {
  return (process.env.TELEGRAM_CHAT_IDS ?? '')
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean);
}

async function sendToChat(token: string, chatId: string, message: string): Promise<TelegramDelivery | null> {
  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: message }),
    });

    const body = (await response.json().catch(() => null)) as {
      ok?: boolean;
      result?: { message_id?: unknown };
    } | null;

    if (!response.ok) {
      console.error('[telegram] sendMessage failed', chatId, response.status, body);
      return null;
    }

    const messageId = body?.result?.message_id;
    if (typeof messageId !== 'number') {
      console.error('[telegram] sendMessage missing message_id', chatId, body);
      return null;
    }

    return { telegramChatId: chatId, telegramMessageId: messageId };
  } catch (err) {
    console.error('[telegram] sendMessage error', chatId, err);
    return null;
  }
}

async function deliverAdminTelegramNotification(message: string): Promise<TelegramDelivery[]> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatIds = getTelegramChatIds();
  if (!token || chatIds.length === 0) return [];

  const results = await Promise.all(chatIds.map((chatId) => sendToChat(token, chatId, message)));
  return results.filter((item): item is TelegramDelivery => item !== null);
}

export async function sendAdminTelegramNotification(message: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatIds = getTelegramChatIds();
  if (!token || chatIds.length === 0) return;

  try {
    after(() => deliverAdminTelegramNotification(message));
  } catch (err) {
    console.error('[telegram] after() unavailable, sending inline', err);
    await deliverAdminTelegramNotification(message);
  }
}

export async function sendAdminTelegramNotificationDeliveries(
  message: string,
): Promise<TelegramDelivery[]> {
  return deliverAdminTelegramNotification(message);
}
