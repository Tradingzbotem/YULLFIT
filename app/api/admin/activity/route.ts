import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { getAdminInboxSnapshot } from '@/lib/admin/activity';
import { getSessionEmailFromCookie, isAdminEmail } from '@/lib/yullfit/utils';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const cookie = await cookies();
  const email = getSessionEmailFromCookie(cookie.get('session')?.value ?? '');
  if (!isAdminEmail(email)) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  const snapshot = await getAdminInboxSnapshot();
  return NextResponse.json({
    unreadCount: snapshot.unreadCount,
    latest: snapshot.latest
      ? {
          id: snapshot.latest.id,
          title: snapshot.latest.title,
          type: snapshot.latest.type,
        }
      : null,
  });
}
