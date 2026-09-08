'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import PanelHeaderActions from '@/components/panel/PanelHeaderActions';
import AdminMobileBottomNav from '@/components/admin/mobile/AdminMobileBottomNav';
import AdminActivityPoller from '@/components/admin/AdminActivityPoller';
import { adminHref } from '@/lib/admin/paths';

const LINKS = [
  { href: '/admin', label: 'Przegląd' },
  { href: '/admin/klienci', label: 'Klienci' },
  { href: '/admin/wiadomosci', label: 'Wiadomości' },
  { href: '/admin/terminy', label: 'Terminy' },
  { href: '/admin/moj-kalendarz', label: 'Kalendarz Yulii' },
];

const MONTH_ONLY_PATHS = ['/admin/terminy', '/admin/moj-kalendarz'];
const NO_CLIENT_PATHS = ['/admin', '/admin/wiadomosci', ...MONTH_ONLY_PATHS];

const CLIENT_PATHS = ['/admin/klienci', '/admin/wymiary', '/admin/zdjecia', '/admin/cele', '/admin/kalendarz'];

export default function AdminShell({
  children,
  unreadCount = 0,
  contactUnreadCount = 0,
}: {
  children: React.ReactNode;
  unreadCount?: number;
  contactUnreadCount?: number;
  latestTitle?: string | null;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const client = searchParams.get('client');
  const month = searchParams.get('month');
  const onMobileChat = Boolean(pathname?.startsWith('/admin/klienci/wiadomosci') && client);

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/konto/logowanie');
    router.refresh();
  }

  return (
    <main
      className={`landing-page min-h-screen w-full overflow-x-hidden px-3 pb-[calc(5.75rem+env(safe-area-inset-bottom,0px))] pt-5 antialiased md:px-5 md:pb-16 md:pt-28${
        onMobileChat ? ' admin-mobile-chat' : ''
      }`}
    >
      <AdminActivityPoller unreadCount={unreadCount} />
      <div className="landing-glass-shell mx-auto w-full max-w-[1120px]">
        <header className="hidden flex-col gap-4 sm:flex-row sm:items-start sm:justify-between md:flex">
          <div>
            <p className="landing-section-intro__label text-[0.6875rem] font-semibold uppercase tracking-[0.14em]">
              YullFit
            </p>
            <h1 className="mt-1 text-[1.55rem] font-semibold tracking-tight text-white sm:text-[1.75rem]">
              Admin
            </h1>
            <p className="mt-2 max-w-[40rem] text-[0.9375rem] leading-relaxed text-white/75">
              Dzisiejsze treningi, wolne terminy, wiadomości i szybkie wejście do klientki.
            </p>
          </div>
          <PanelHeaderActions variant="admin" />
        </header>

        <div className="mt-5 hidden md:block">
          <nav className="landing-panel-subnav" aria-label="Admin YullFit">
            {LINKS.map((item) => {
              const active =
                item.href === '/admin'
                  ? pathname === '/admin'
                  : item.href === '/admin/klienci'
                    ? Boolean(pathname && CLIENT_PATHS.some((path) => pathname.startsWith(path)))
                    : pathname?.startsWith(item.href);
              const badge = item.href === '/admin/wiadomosci' && contactUnreadCount > 0 ? contactUnreadCount : null;
              const keepClient = !NO_CLIENT_PATHS.includes(item.href);
              const keepMonth = MONTH_ONLY_PATHS.includes(item.href);
              return (
                <Link
                  key={item.href}
                  href={adminHref(item.href, keepMonth ? { month } : keepClient ? { client, month } : undefined)}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                  {badge ? <span className="admin-nav-count">{badge > 9 ? '9+' : badge}</span> : null}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="admin-mobile-chrome mb-4 flex items-center justify-between gap-3 md:hidden">
          <p className="landing-section-intro__label text-[0.6875rem] font-semibold uppercase tracking-[0.14em]">
            YullFit Admin
          </p>
          <button
            type="button"
            onClick={logout}
            className="landing-btn-ghost min-h-11 rounded-full border px-3 text-[0.75rem] font-semibold text-white/90"
          >
            Wyloguj
          </button>
        </div>

        <div className="md:mt-7">{children}</div>
      </div>
      <AdminMobileBottomNav unreadCount={contactUnreadCount} />
    </main>
  );
}
