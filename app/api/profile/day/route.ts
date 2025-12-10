import { NextResponse } from 'next/server';
import { dayEntrySchema, DayEntryInput, ensureDayShape, getSessionEmailFromCookie } from '@/lib/yullfit/utils';
import type { DayEntry } from '@/lib/yullfit/types';
import { listEntries, saveEntry } from '@/lib/db';
import { cookies } from 'next/headers';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get('date') || '';
  const cookieStore = await cookies();
  const userId = getSessionEmailFromCookie(cookieStore.get('session')?.value ?? '') ?? 'demo';
  const rows = await listEntries<DayEntry>(userId, 'days', { from: date, to: date, limit: 1 });
  const day = rows[0]?.payload ?? null;
  return NextResponse.json({ day });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const parsed = dayEntrySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid day' }, { status: 400 });
  }
  const data: DayEntryInput = parsed.data;
  const shaped = ensureDayShape(data.date, data);
  const cookieStore = await cookies();
  const userId = getSessionEmailFromCookie(cookieStore.get('session')?.value ?? '') ?? 'demo';
  await saveEntry(userId, 'days', { ...shaped, date: shaped.date });
  return NextResponse.json({ ok: true, day: shaped });
}

export async function PUT(req: Request) {
  const body = await req.json().catch(() => ({}));
  const parsed = dayEntrySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid day' }, { status: 400 });
  }
  const data: DayEntryInput = parsed.data;
  const cookieStore = await cookies();
  const userId = getSessionEmailFromCookie(cookieStore.get('session')?.value ?? '') ?? 'demo';
  const existing = (await listEntries<DayEntry>(userId, 'days', { from: data.date, to: data.date, limit: 1 }))[0]?.payload ?? ({} as Partial<DayEntry>);
  const merged = ensureDayShape(
    data.date,
    {
      ...existing,
      ...data,
      meals: data.meals ?? existing['meals'],
      trainings: data.trainings ?? existing['trainings'],
    } as Partial<DayEntry>
  );
  await saveEntry(userId, 'days', { ...merged, date: merged.date });
  return NextResponse.json({ ok: true, day: merged });
}


