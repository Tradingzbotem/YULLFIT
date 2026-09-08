import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { findUnreadCoachMessage } from '@/lib/konto/coach-inbox';
import { getChatPermission } from '@/lib/konto/chat-permission-store';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '');
  if (!userId) {
    return NextResponse.json({ unread: null });
  }

  try {
    if (!(await getChatPermission(userId))) {
      return NextResponse.json({ unread: null });
    }
    const unread = await findUnreadCoachMessage(userId);
    return NextResponse.json({ unread });
  } catch {
    return NextResponse.json({ unread: null });
  }
}
