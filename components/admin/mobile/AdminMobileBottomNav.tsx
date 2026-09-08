'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalendarClock, CalendarDays, LayoutDashboard, MessageCircle, Users } from 'lucide-react';

const LINKS = [
  { href: '/admin', label: 'Przegląd', Icon: LayoutDashboard, match: 'overview' as const },
  { href: '/admin/klienci', label: 'Klienci', Icon: Users, match: 'clients' as const },
  { href: '/admin/wiadomosci', label: 'Wiadomości', Icon: MessageCircle, match: 'messages' as const },
  { href: '/admin/terminy', label: 'Terminy', Icon: CalendarClock, match: 'slots' as const },
  { href: '/admin/moj-kalendarz', label: 'Mój kal.', Icon: CalendarDays, match: 'personal' as const },
];

function isActive(pathname: string | null, match: (typeof LINKS)[number]['match']) {
  if (!pathname) return false;
  if (match === 'overview') return pathname === '/admin';
  if (match === 'clients') {
    return (
      pathname.startsWith('/admin/klienci') ||
      pathname.startsWith('/admin/wymiary') ||
      pathname.startsWith('/admin/zdjecia') ||
      pathname.startsWith('/admin/cele') ||
      pathname.startsWith('/admin/kalendarz')
    );
  }
  if (match === 'messages') return pathname.startsWith('/admin/wiadomosci');
  if (match === 'personal') return pathname.startsWith('/admin/moj-kalendarz');
  return pathname.startsWith('/admin/terminy');
}

export default function AdminMobileBottomNav({ unreadCount = 0 }: { unreadCount?: number }) {
  const pathname = usePathname();

  return (
    <nav className="app-mobile-bottom-nav admin-mobile-bottom-nav md:hidden" aria-label="Nawigacja admina">
      {LINKS.map(({ href, label, Icon, match }) => {
        const active = isActive(pathname, match);
        const showBadge = match === 'messages' && unreadCount > 0;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`app-mobile-bottom-nav__item admin-mobile-bottom-nav__item ${active ? 'is-active' : ''}`}
          >
            <span className="relative">
              <Icon className="h-5 w-5" strokeWidth={active ? 2 : 1.7} aria-hidden />
              {showBadge ? (
                <span className="absolute -right-1.5 -top-1 h-2 w-2 rounded-full bg-white" aria-hidden />
              ) : null}
            </span>
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
