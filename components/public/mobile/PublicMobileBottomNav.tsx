'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Home, LayoutGrid, MessageCircle, UserRound } from 'lucide-react';
import { getLandingCopy } from '@/lib/landing-copy';
import { landingHref, parseLandingLang, withLandingLang } from '@/lib/landing-locale';
import { isAuthPath, isPublicAppPath } from '@/lib/mobile-chrome';

export default function PublicMobileBottomNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lang = parseLandingLang(searchParams.get('lang'));
  const labels = getLandingCopy(lang).mobileNav;
  const [hash, setHash] = useState('');
  const [loggedIn, setLoggedIn] = useState(isAuthPath(pathname) ? false : Boolean(pathname?.startsWith('/konto')));

  useEffect(() => {
    const sync = () => setHash(typeof window !== 'undefined' ? window.location.hash : '');
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, [pathname]);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/auth/me', { cache: 'no-store' });
        if (!res.ok) {
          if (alive) setLoggedIn(false);
          return;
        }
        const data = (await res.json().catch(() => ({}))) as { email?: string | null };
        if (alive) setLoggedIn(Boolean(data?.email));
      } catch {
        if (alive) setLoggedIn(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [pathname]);

  if (!isPublicAppPath(pathname)) return null;

  const onHome = pathname === '/';
  const onPackages = onHome && (hash === '#pakiety' || hash === '#programy' || hash === '#oferta');
  const onContact = pathname === '/kontakt';
  const onAccount = Boolean(pathname?.startsWith('/konto'));
  const accountHref = withLandingLang(loggedIn ? '/konto' : '/konto/logowanie', lang);

  function scrollToPackages() {
    const target = document.getElementById('pakiety') || document.getElementById('programy');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', landingHref(lang, 'pakiety'));
    setHash('#pakiety');
  }

  return (
    <nav className="app-mobile-bottom-nav app-mobile-bottom-nav--4 md:hidden" aria-label="Nawigacja">
      <Link
        href={landingHref(lang)}
        aria-current={onHome && !onPackages && !onContact ? 'page' : undefined}
        className={`app-mobile-bottom-nav__item ${onHome && !onPackages && !onContact ? 'is-active' : ''}`}
      >
        <Home className="h-5 w-5" strokeWidth={onHome && !onPackages && !onContact ? 2 : 1.7} aria-hidden />
        <span>{labels.home}</span>
      </Link>
      <Link
        href={landingHref(lang, 'pakiety')}
        aria-current={onPackages ? 'page' : undefined}
        className={`app-mobile-bottom-nav__item ${onPackages ? 'is-active' : ''}`}
        onClick={(event) => {
          if (!onHome) return;
          event.preventDefault();
          scrollToPackages();
        }}
      >
        <LayoutGrid className="h-5 w-5" strokeWidth={onPackages ? 2 : 1.7} aria-hidden />
        <span>{labels.programs}</span>
      </Link>
      <Link
        href={withLandingLang('/kontakt', lang)}
        aria-current={onContact ? 'page' : undefined}
        className={`app-mobile-bottom-nav__item ${onContact ? 'is-active' : ''}`}
      >
        <MessageCircle className="h-5 w-5" strokeWidth={onContact ? 2 : 1.7} aria-hidden />
        <span>{labels.contact}</span>
      </Link>
      <Link
        href={accountHref}
        aria-current={onAccount ? 'page' : undefined}
        className={`app-mobile-bottom-nav__item ${onAccount ? 'is-active' : ''}`}
      >
        <UserRound className="h-5 w-5" strokeWidth={onAccount ? 2 : 1.7} aria-hidden />
        <span>{labels.account}</span>
      </Link>
    </nav>
  );
}
