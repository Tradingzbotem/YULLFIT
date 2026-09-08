import { timingSafeEqual } from 'crypto';
import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { saveEntry } from '@/lib/db';
import {
  isTelegramInboundProcessed,
  markTelegramInboundProcessed,
} from '@/lib/notifications/telegram-inbound-processed';
import { findTelegramMessageMapping } from '@/lib/notifications/telegram-message-map';

function ignored() {
  return NextResponse.json({ ok: true, ignored: true });
}

function webhookSecretsEqual(expected: string, received: string): boolean {
  const left = Buffer.from(expected);
  const right = Buffer.from(received);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

function getAdminTelegramChatIds(): string[] {
  return (process.env.TELEGRAM_CHAT_IDS ?? '')
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean);
}

function isAllowedAdminChat(telegramChatId: string): boolean {
  return getAdminTelegramChatIds().includes(telegramChatId);
}

export async function POST(req: Request) {
  const expectedSecret = process.env.TELEGRAM_WEBHOOK_SECRET ?? '';
  const receivedSecret = req.headers.get('x-telegram-bot-api-secret-token') ?? '';
  if (!expectedSecret || !webhookSecretsEqual(expectedSecret, receivedSecret)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      update_id?: unknown;
      message?: {
        message_id?: unknown;
        text?: unknown;
        chat?: { id?: unknown };
        reply_to_message?: { message_id?: unknown };
      };
    };

    const message = body?.message;
    if (!message) return ignored();

    const text = typeof message.text === 'string' ? message.text : '';
    if (!text) return ignored();

    const replyToTelegramMessageId = message.reply_to_message?.message_id;
    if (typeof replyToTelegramMessageId !== 'number') return ignored();

    const telegramChatIdRaw = message.chat?.id;
    const telegramMessageId = message.message_id;
    const updateId = body.update_id;
    if (
      telegramChatIdRaw === undefined ||
      telegramChatIdRaw === null ||
      typeof telegramMessageId !== 'number' ||
      typeof updateId !== 'number'
    ) {
      return ignored();
    }

    const telegramChatId = String(telegramChatIdRaw);
    if (!isAllowedAdminChat(telegramChatId)) {
      return NextResponse.json({ ok: false }, { status: 403 });
    }

    const alreadyProcessed = await isTelegramInboundProcessed({
      telegramChatId,
      telegramMessageId,
      updateId,
    });
    if (alreadyProcessed) {
      return NextResponse.json({ ok: true });
    }

    const mapping = await findTelegramMessageMapping(telegramChatId, replyToTelegramMessageId);
    if (!mapping || mapping.kind !== 'chat') return ignored();

    const payload = {
      id: `c_${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      from: 'coach' as const,
      text,
    };
    await saveEntry(mapping.userId, 'chat', payload);
    await markTelegramInboundProcessed({
      telegramChatId,
      telegramMessageId,
      updateId,
    });

    revalidatePath('/konto/trener');
    revalidatePath('/konto');
    revalidatePath('/admin');
    revalidatePath('/admin/wiadomosci');
    revalidatePath('/admin/klienci/wiadomosci');

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
