import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getSessionEmailFromCookie, isAdminEmail } from '@/lib/yullfit/utils';

export default async function OnlineCoachingLayout({ children }: { children: React.ReactNode }) {
  const cookie = await cookies();
  const email = getSessionEmailFromCookie(cookie.get('session')?.value ?? '');
  if (!isAdminEmail(email)) {
    redirect('/konto');
  }

  return children;
}
