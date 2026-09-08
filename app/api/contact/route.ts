import { NextResponse } from 'next/server';
import { z } from 'zod';
import { saveEntry } from '@/lib/db';
import { logContactActivity } from '@/lib/admin/activity';

const contactSchema = z
  .object({
    name: z.string().min(2).max(120),
    phone: z.string().min(6).max(40).optional().or(z.literal('')),
    email: z.string().email().max(160).optional().or(z.literal('')),
    message: z.string().min(10).max(2000),
  })
  .refine((data) => Boolean(data.phone?.trim() || data.email?.trim()), {
    message: 'Podaj telefon albo e-mail',
  });

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }
    const { name, phone, email, message } = parsed.data;
    const payload = {
      type: 'contact',
      name,
      phone: phone?.trim() || undefined,
      email: email?.trim() || undefined,
      message,
      date: new Date().toISOString().slice(0, 10),
    };
    const saved = await saveEntry('public', 'notes', payload);
    try {
      await logContactActivity({
        noteId: saved.id,
        name,
        phone: payload.phone,
        email: payload.email,
        message,
      });
    } catch (err) {
      console.error('[contact] activity log failed', err);
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
}
