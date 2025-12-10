import { NextResponse } from 'next/server';
import { saveEntry } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = body?.message?.text ?? body?.message ?? body?.text ?? '';
    if (!message) return NextResponse.json({ ok: false }, { status: 400 });
    const userId = 'demo';
    const payload = { id: `c_${Date.now()}`, date: new Date().toISOString().slice(0, 10), from: 'coach' as const, text: String(message) };
    await saveEntry(userId, 'chat', payload);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}


