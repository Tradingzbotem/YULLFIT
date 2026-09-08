import { Suspense } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import { getAdminInboxSnapshot } from '@/lib/admin/activity';
import { getSessionEmailFromCookie, isAdminEmail } from '@/lib/yullfit/utils';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const cookie = await cookies();
  const email = getSessionEmailFromCookie(cookie.get('session')?.value ?? '');
  if (!isAdminEmail(email)) {
    redirect('/konto');
  }

  const inbox = await getAdminInboxSnapshot();

  return (
    <Suspense
      fallback={
        <main className="landing-page min-h-screen w-full px-3 pb-10 pt-24 antialiased sm:px-5 sm:pt-28">
          <div className="landing-glass-shell mx-auto w-full max-w-[1120px] min-h-[40vh]" />
        </main>
      }
    >
      <AdminShell unreadCount={inbox.unreadCount} contactUnreadCount={inbox.contactUnreadCount} latestTitle={inbox.latest?.title ?? null}>
        {children}
      </AdminShell>
    </Suspense>
  );
}
