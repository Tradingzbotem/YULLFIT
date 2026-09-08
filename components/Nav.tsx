'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Leaf } from 'lucide-react';
import PanelHeaderChrome from '@/components/panel/PanelHeaderChrome';
import { getLandingCopy } from '@/lib/landing-copy';
import { landingHref, LANDING_LANGS, parseLandingLang, withLandingLang } from '@/lib/landing-locale';
import { isAuthPath, isPanelPath } from '@/lib/mobile-chrome';

function HomeLandingNav() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const lang = parseLandingLang(searchParams.get('lang'));
  const c = getLandingCopy(lang);
  const onAuthPage = isAuthPath(pathname);
  const onPanel = isPanelPath(pathname);
  const hideOnMobile = onPanel || onAuthPage;
  const [loggedIn, setLoggedIn] = useState(onPanel);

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

  return (
    <header className={`landing-nav${hideOnMobile ? ' hidden md:block' : ''}`}>
      {pathname === '/' ? (
        <Link
          href={withLandingLang('/konto/rejestracja', lang)}
          className="landing-info-bar"
          aria-label={`${c.infoBar.lead}. ${c.infoBar.rest}`}
        >
          <span className="landing-info-bar__inner">
            <span className="landing-info-bar__gift" aria-hidden>
              🎁
            </span>
            <span className="landing-info-bar__lead">{c.infoBar.lead}</span>
            <span className="landing-info-bar__detail">
              <span className="landing-info-bar__sep" aria-hidden>
                |
              </span>
              <span className="landing-info-bar__rest">{c.infoBar.rest}</span>
            </span>
            <span className="landing-info-bar__arrow" aria-hidden>
              →
            </span>
          </span>
        </Link>
      ) : null}
      <div className={`landing-nav__inner${onPanel ? ' landing-nav__inner--panel' : ''}`}>
        <div className={`flex min-w-0 items-center gap-2 sm:gap-3${onPanel ? ' flex-nowrap' : ' flex-wrap'}`}>
          <Link href={landingHref(lang)} className="landing-nav__brand flex items-center gap-2 transition hover:opacity-90">
            <span className="landing-nav__logo-icon flex h-8 w-8 items-center justify-center rounded-full sm:h-9 sm:w-9">
              <Leaf className="h-4 w-4 sm:h-[1.125rem] sm:w-[1.125rem]" strokeWidth={1.75} aria-hidden />
            </span>
            <span className="landing-nav__brand-name text-[0.95rem] font-bold tracking-tight sm:text-base">YullFit</span>
          </Link>
          <div className="landing-nav__langs flex items-center gap-0.5 rounded-full p-0.5" role="group" aria-label="Language">
            {LANDING_LANGS.map((code) => {
              const active = lang === code;
              return (
                <Link
                  key={code}
                  href={code === 'pl' ? (pathname || '/') : `${pathname}?lang=${code}`}
                  scroll={false}
                  className={`landing-nav__lang rounded-full px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-wide transition sm:px-2.5 sm:text-xs ${
                    active ? 'landing-nav__lang--active' : ''
                  }`}
                >
                  {code}
                </Link>
              );
            })}
          </div>
        </div>
        {onPanel ? (
          <div className="ml-auto">
            <PanelHeaderChrome lang={lang} showBookCta />
          </div>
        ) : (
          <nav className="landing-nav__desktop-actions flex items-center gap-2 sm:gap-4">
            {loggedIn ? (
              <>
                {pathname !== '/konto' && !pathname?.startsWith('/konto/') && (
                  <Link
                    href={withLandingLang('/konto', lang)}
                    className="landing-nav__link text-sm font-medium transition"
                  >
                    {c.panel.title}
                  </Link>
                )}
                <button
                  type="button"
                  className="landing-nav__link text-sm font-medium transition"
                  onClick={async () => {
                    await fetch('/api/auth/logout', { method: 'POST' });
                    setLoggedIn(false);
                    router.push(landingHref(lang));
                    router.refresh();
                  }}
                >
                  {c.nav.logout}
                </button>
              </>
            ) : (
              <Link
                href={withLandingLang('/konto/logowanie', lang)}
                className="landing-nav__link text-sm font-medium transition"
              >
                {c.nav.login}
              </Link>
            )}
            <Link
              href={withLandingLang('/kontakt', lang)}
              className="landing-nav__cta inline-flex shrink-0 items-center justify-center rounded-full px-3.5 py-2 text-xs font-semibold sm:px-5 sm:text-sm"
            >
              {c.nav.book}
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}

export default function Nav() {
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
      document.documentElement.style.setProperty('--scroll-progress', `${progress}%`);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname?.startsWith('/admin')) return null;
  return <HomeLandingNav />;
}
