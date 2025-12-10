import { NextResponse } from 'next/server';
import { getOverview } from '@/lib/konto/overview';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';

export async function GET() {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  const data = await getOverview(userId);
  return NextResponse.json(data);
}


