import { NextResponse } from 'next/server';
import { z } from 'zod';
import { saveEntry } from '@/lib/db';

const orderSchema = z.object({
  program: z.enum(['indywidualny-trening', 'swiadome-odzywianie']),
  name: z.string().min(2).max(120),
  email: z.string().email().max(160).optional().or(z.literal('')),
  phone: z.string().min(6).max(40),
  message: z.string().max(2000).optional().or(z.literal('')),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = orderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }
    const { program, name, email, phone, message } = parsed.data;
    const payload = {
      type: 'order',
      program,
      name,
      email: email || undefined,
      phone,
      message: message || undefined,
      date: new Date().toISOString().slice(0, 10),
    };
    await saveEntry('public', 'notes', payload);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
}


