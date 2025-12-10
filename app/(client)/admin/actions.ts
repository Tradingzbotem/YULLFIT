'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { getSessionEmailFromCookie, isAdminEmail } from '@/lib/yullfit/utils';
import { saveEntry } from '@/lib/db';

type AdminSendMessageResult = { ok: true } | { ok: false; error: string };

export async function adminSendMessage(formData: FormData): Promise<AdminSendMessageResult> {
  try {
    const cookie = await cookies();
    const sessionRaw = cookie.get('session')?.value ?? '';
    const senderEmail = getSessionEmailFromCookie(sessionRaw);

    if (!senderEmail || !isAdminEmail(senderEmail)) {
      return { ok: false, error: 'Unauthorized' };
    }

    const clientEmail = String(formData.get('clientEmail') ?? '').trim();
    const text = String(formData.get('text') ?? '').trim();

    if (!clientEmail || !text) {
      return { ok: false, error: 'Missing fields' };
    }

    // Mirror coachSendMessage structure: payload { id, date, from: 'coach', text }
    const msg = {
      id: `c_${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      from: 'coach' as const,
      text,
    };

    await saveEntry(clientEmail, 'chat', msg);

    revalidatePath(`/admin?client=${encodeURIComponent(clientEmail)}`);
    revalidatePath('/konto');

    return { ok: true };
  } catch (e: any) {
    return { ok: false, error: e?.message ?? 'Unknown error' };
  }
}


export async function adminMarkThreadRead(formData: FormData) {
  const clientEmail = String(formData.get('clientEmail') ?? '');
  const latestId = String(formData.get('latestId') ?? '');
  if (!clientEmail || !latestId) return;

  // Autoryzacja admina (jak w adminSendMessage)
  const cookie = await cookies();
  const sessionRaw = cookie.get('session')?.value ?? '';
  const me = getSessionEmailFromCookie(sessionRaw);
  if (!me || !isAdminEmail(me)) return;

  // cookie per wątek klienta
  const key = `admin_chat_seen_${encodeURIComponent(clientEmail)}`;
  cookie.set(key, latestId, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/admin',
    // ważność np. 90 dni
    maxAge: 60 * 60 * 24 * 90,
  });
}


