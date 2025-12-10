import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie, isAdminEmail } from '@/lib/yullfit/utils';

export async function GET() {
  const cookieStore = await cookies();
  const session = cookieStore.get('session')?.value ?? '';
  const email = getSessionEmailFromCookie(session);
  const isAdmin = isAdminEmail(email ?? '');
  return NextResponse.json({ email, isAdmin });
}



