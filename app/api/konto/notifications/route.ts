import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import {
  dismissPanelNotification,
  isDismissibleNotificationId,
} from '@/lib/konto/notification-dismiss-store';
import { collectPanelNotifications } from '@/lib/konto/panel-notifications';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '');
  if (!userId) {
    return NextResponse.json({ items: [] as const });
  }

  try {
    const items = await collectPanelNotifications(userId);
    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ items: [] as const });
  }
}

export async function DELETE(req: Request) {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '');
  if (!userId) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const id = new URL(req.url).searchParams.get('id')?.trim() ?? '';
  if (!isDismissibleNotificationId(id)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  try {
    await dismissPanelNotification(userId, id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
