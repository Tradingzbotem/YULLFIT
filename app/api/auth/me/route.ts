import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie, isAdminEmail } from '@/lib/yullfit/utils';
import { resolvePanelHeaderUser } from '@/lib/konto/resolve-panel-user';

export async function GET() {
  const cookieStore = await cookies();
  const session = cookieStore.get('session')?.value ?? '';
  const email = getSessionEmailFromCookie(session);
  const isAdmin = isAdminEmail(email ?? '');
  const user = await resolvePanelHeaderUser(email).catch(() => null);
  return NextResponse.json({
    email,
    isAdmin,
    name: user?.name ?? '',
    photoUrl: user?.photoUrl ?? null,
  });
}
