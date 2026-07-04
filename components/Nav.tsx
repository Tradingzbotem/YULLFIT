// components/Nav.tsx
'use client';


import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Leaf } from 'lucide-react';
import { getLandingCopy } from '@/lib/landing-copy';
import { landingHref, LANDING_LANGS, parseLandingLang } from '@/lib/landing-locale';
import { SupportedLanguage, useI18n } from '@/lib/i18n';


const links = [
  { href: '/', key: 'nav.links.home' },
  { href: '/o-mnie', key: 'nav.links.about' },
  { href: '/motywacja', key: 'nav.links.motivation' },
  { href: '/#programy', key: 'nav.links.shop' },
  { href: '/kontakt', key: 'nav.links.collaboration' },
];

/** Minimalna nawigacja tylko dla strony głównej (jasny layout landing). */
function HomeLandingNav() {
  const searchParams = useSearchParams();
  const lang = parseLandingLang(searchParams.get('lang'));
  const c = getLandingCopy(lang);

  return (
    <header className="landing-nav">
      <div className="landing-nav__inner">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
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
                  href={code === 'pl' ? '/' : `/?lang=${code}`}
                  scroll={false}
                  className={`landing-nav__lang rounded-full px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-wide transition sm:px-2.5 sm:text-xs ${
                    active ? 'landing-nav__lang--active' : 'hover:bg-[rgba(255,255,255,0.1)]'
                  }`}
                >
                  <span className={active ? 'text-white' : 'text-[rgba(255,255,255,0.75)]'}>{code}</span>
                </Link>
              );
            })}
          </div>
        </div>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link href={landingHref(lang, 'pakiety')} className="landing-nav__link text-sm font-medium transition">
            {c.nav.pricing}
          </Link>
          <Link
            href={landingHref(lang, 'kontakt')}
            className="landing-nav__cta inline-flex shrink-0 items-center justify-center rounded-full px-3.5 py-2 text-xs font-semibold sm:px-5 sm:text-sm"
          >
            {c.nav.book}
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default function Nav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { t, lang, setLang } = useI18n();
  const [loggedIn, setLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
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
  useEffect(() => {
    // Simple cookie check for demo session
    if (typeof document !== 'undefined') {
      setLoggedIn(document.cookie.includes('session='));
    }
    // fetch admin flag
    (async () => {
      try {
        const res = await fetch('/api/auth/me', { cache: 'no-store' });
        if (!res.ok) return setIsAdmin(false);
        const data = (await res.json().catch(() => ({}))) as { isAdmin?: boolean };
        setIsAdmin(!!data?.isAdmin);
      } catch {
        setIsAdmin(false);
      }
    })();
  }, [pathname, open]);

  if (pathname === '/') {
    return <HomeLandingNav />;
  }

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto mt-6 max-w-6xl px-6">
        <div className="rounded-full border border-white/20 bg-gradient-to-r from-purple-900/50 to-black/80 backdrop-blur-xl shadow-md [box-shadow:0_0_40px_rgba(245,158,11,.16)]">
          <div className="flex items-center justify-between gap-6 px-4 py-2 md:px-6 md:py-3">
            {/* Logo */}
            <Link href="/" className="block">
              <span className="text-xl md:text-2xl font-bold text-white tracking-wide">YullFit</span>
            </Link>

            {/* Links */}
            <nav className="hidden md:flex items-center gap-2">
              {[
                { href: '/', label: t('nav.links.home') },
                { href: '/o-mnie', label: t('nav.links.about') },
                { href: '/motywacja', label: t('nav.links.motivation') },
                { href: '/#programy', label: t('nav.links.shop') },
                { href: '/kontakt', label: t('nav.links.collaboration') },
              ].map((l) => {
                const active = l.href === '/' ? pathname === '/' : pathname?.startsWith(l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={`rounded-full border border-white/20 px-4 py-1 text-sm font-medium text-gray-200 transition hover:bg-white/10 hover:text-white hover:shadow [--coastal:rgba(245,158,11,.22)] hover:shadow-[0_0_30px_var(--coastal)] ${active ? 'bg-white/10 text-white' : ''}`}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right side: language toggle + auth buttons + mobile menu */}
            <div className="flex items-center gap-3">
              {/* Language toggle */}
              <div className="hidden sm:flex items-center gap-1 rounded-full border border-white/20 p-1">
                {(['pl', 'en', 'ru'] as SupportedLanguage[]).map((code) => (
                  <button
                    key={code}
                    onClick={() => {
                      setLang(code);
                      // Sync URL ?lang=... so server components (e.g., modules) load correct language
                      try {
                        const params = new URLSearchParams(searchParams?.toString() ?? '');
                        params.set('lang', code);
                        const query = params.toString();
                        router.replace(query ? `${pathname}?${query}` : `${pathname}`, { scroll: false });
                      } catch { }
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition ${lang === code ? 'bg-purple-600 text-white' : 'text-gray-200 hover:bg-white/10'
                      }`}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* Auth buttons */}
              <div className="hidden md:flex items-center gap-2">
                {loggedIn ? (
                  <>
                    {isAdmin && (
                      <Link
                        href="/admin"
                        className="inline-flex rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-fuchsia-200 hover:bg-white/10 hover:text-white transition"
                      >
                        {t('nav.admin')}
                      </Link>
                    )}
                    <Link
                      href="/konto"
                      className="inline-flex rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-gray-100 hover:bg-white/10 hover:text-white transition"
                    >
                      {t('nav.account')}
                    </Link>
                    <button
                      onClick={async () => {
                        await fetch('/api/auth/logout', { method: 'POST' });
                        setLoggedIn(false);
                        router.push('/');
                      }}
                      className="inline-flex bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-500 hover:to-amber-600 text-black font-semibold px-6 py-2 rounded-full transition shadow-[0_12px_36px_rgba(245,158,11,.28)]"
                    >
                      {t('nav.logout')}
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/konto/logowanie"
                      className="inline-flex rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-gray-100 hover:bg-white/10 hover:text-white transition"
                    >
                      {t('nav.login')}
                    </Link>
                    <Link
                      href="/konto/rejestracja"
                      className="inline-flex bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-500 hover:to-amber-600 text-black font-semibold px-6 py-2 rounded-full transition shadow-[0_12px_36px_rgba(245,158,11,.28)]"
                    >
                      {t('nav.signup')}
                    </Link>
                  </>
                )}
              </div>

              {/* Mobile menu button */}
              <button
                aria-label={t('nav.menu')}
                className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/20 bg-black/40 text-white active:scale-[0.98] transition"
                onClick={() => setOpen((s) => !s)}
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                <span className="sr-only">{t('nav.menu')}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile panel */}
      {open && (
        <div id="mobile-menu" className="md:hidden mx-auto mt-3 max-w-6xl px-6" role="dialog" aria-modal="true">
          <div className="rounded-2xl border border-white/20 bg-gradient-to-r from-purple-900/40 to-black/80 backdrop-blur-lg p-3 shadow-md [box-shadow:0_0_40px_rgba(34,165,216,.16)]">
            <div className="flex flex-col gap-2">
              {links.map((l) => {
                const active = l.href === '/' ? pathname === '/' : pathname?.startsWith(l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={`rounded-full border border-white/20 px-5 py-2 text-sm font-medium ${active ? 'bg-white/10 text-white' : 'text-gray-200 hover:bg-white/10'}`}
                    onClick={() => setOpen(false)}
                  >
                    {t(l.key)}
                  </Link>
                );
              })}

              <div className="flex items-center gap-2 mt-2">
                {(['pl', 'en', 'ru'] as SupportedLanguage[]).map((code) => (
                  <button
                    key={code}
                    onClick={() => setLang(code)}
                    className={`flex-1 rounded-full border border-white/20 px-3 py-2 text-xs font-semibold ${lang === code ? 'bg-purple-600 text-white' : 'text-gray-200'
                      }`}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2">
                {loggedIn ? (
                  <>
                    {isAdmin && (
                      <Link
                        href="/admin"
                        className="rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-fuchsia-200 hover:bg-white/10 hover:text-white text-center"
                        onClick={() => { setOpen(false); }}
                      >
                        {t('nav.admin')}
                      </Link>
                    )}
                    <Link
                      href="/konto"
                      className="rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-gray-100 hover:bg-white/10 hover:text-white text-center"
                      onClick={() => { setOpen(false); }}
                    >
                      {t('nav.account')}
                    </Link>
                    <button
                      className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-500 hover:to-amber-600 text-black font-semibold px-6 py-2 rounded-full transition shadow-[0_12px_36px_rgba(245,158,11,.28)] text-center"
                      onClick={async () => { await fetch('/api/auth/logout', { method: 'POST' }); setLoggedIn(false); setOpen(false); router.push('/'); }}
                    >
                      {t('nav.logout')}
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/konto/logowanie"
                      className="rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-gray-100 hover:bg-white/10 hover:text-white text-center"
                      onClick={() => { setOpen(false); }}
                    >
                      {t('nav.login')}
                    </Link>
                    <Link
                      href="/konto/rejestracja"
                      className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-500 hover:to-amber-600 text-black font-semibold px-6 py-2 rounded-full transition shadow-[0_12px_36px_rgba(245,158,11,.28)] text-center"
                      onClick={() => { setOpen(false); }}
                    >
                      {t('nav.signup')}
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}


