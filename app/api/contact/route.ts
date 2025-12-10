import { NextResponse } from 'next/server';
import { z } from 'zod';
import { saveEntry } from '@/lib/db';

const contactSchema = z.object({
  name: z.string().min(2).max(120),
  phone: z.string().min(6).max(40),
  message: z.string().min(10).max(2000),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }
    const { name, phone, message } = parsed.data;
    const payload = {
      type: 'contact',
      name,
      phone,
      message,
      date: new Date().toISOString().slice(0, 10),
    };
    await saveEntry('public', 'notes', payload);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
}


