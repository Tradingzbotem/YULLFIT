import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';
import { listEntries } from '@/lib/db';
import { type SleepEntry } from '@/lib/schemas/konto';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const from = searchParams.get('from') ?? undefined;
  const to = searchParams.get('to') ?? undefined;
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  const rows = await listEntries<SleepEntry>(userId, 'sleep', { from, to, order: 'desc' });
  return NextResponse.json({ rows });
}


