import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';
import { saveEntry, listEntries, deleteEntry, listUsers } from '@/lib/db';
import { WaterEntrySchema, type WaterEntry } from '@/lib/schemas/konto';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const from = searchParams.get('from') ?? undefined;
  const to = searchParams.get('to') ?? undefined;
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  const rows = await listEntries<WaterEntry>(userId, 'water', { from, to, order: 'desc' });
  return NextResponse.json({ rows });
}

export async function POST(req: Request) {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  const body = await req.json().catch(() => ({}));
  const parsed = WaterEntrySchema.safeParse({ date: body.date, ml: Number(body.ml ?? 0) });
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Invalid payload' }, { status: 400 });
  }
  await saveEntry(userId, 'water', parsed.data);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ ok: false, error: 'Missing id' }, { status: 400 });
  }
  let removed = await deleteEntry(userId, 'water', id);
  if (!removed) {
    // Fallback: try other users (migration from older demo data)
    const users = await listUsers('water');
    for (const u of users) {
      if (u === userId) continue;
      // stop at first successful deletion
      // eslint-disable-next-line no-await-in-loop
      if (await deleteEntry(u, 'water', id)) { removed = true; break; }
    }
  }
  if (!removed) return NextResponse.json({ ok: false, error: 'Not found' }, { status: 404 });
  return NextResponse.json({ ok: true });
}


