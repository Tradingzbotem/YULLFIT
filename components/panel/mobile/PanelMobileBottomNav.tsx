'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Apple, CalendarDays, Home, LogOut, MessageCircle, MoreHorizontal, Ruler, Settings, Sparkles, X } from 'lucide-react';
import { getLandingCopy } from '@/lib/landing-copy';
import { parseLandingLang, withLandingLang } from '@/lib/landing-locale';
import { OnlineCoachingSoonBadge, OnlineCoachingSoonMoreButton } from '@/components/panel/OnlineCoachingComingSoonItem';

const MORE_HREFS = ['/konto/wymiary', '/konto/online-coaching', '/konto/ebooki', '/konto/ustawienia'] as const;

export default function PanelMobileBottomNav({
  hasAvailableSlots = false,
  unreadCoachCount = 0,
  canChatWithYuliia = false,
  isAdmin = false,
}: {
  hasAvailableSlots?: boolean;
  unreadCoachCount?: number;
  canChatWithYuliia?: boolean;
  isAdmin?: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const lang = parseLandingLang(searchParams.get('lang'));
  const copy = getLandingCopy(lang);
  const labels = copy.panel.mobileNav;
  const [moreOpen, setMoreOpen] = useState(false);

  const onHome = pathname === '/konto';
  const onCalendar = Boolean(pathname?.startsWith('/konto/kalendarz'));
  const onCalories = Boolean(pathname?.startsWith('/konto/kalorie'));
  const onCoach = Boolean(pathname?.startsWith('/konto/trener'));
  const onMore = MORE_HREFS.some((href) => pathname?.startsWith(href));

  useEffect(() => {
    if (!moreOpen) return;
    const html = document.documentElement;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    html.classList.add('app-sheet-open');
    document.body.classList.add('app-sheet-open');
    html.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      html.classList.remove('app-sheet-open');
      document.body.classList.remove('app-sheet-open');
      html.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [moreOpen]);

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push(withLandingLang('/konto/logowanie', lang));
    router.refresh();
  }

  return (
    <>
      <nav className="app-mobile-bottom-nav md:hidden" aria-label={copy.panel.title}>
        <Link
          href={withLandingLang('/konto', lang)}
          aria-current={onHome ? 'page' : undefined}
          className={`app-mobile-bottom-nav__item ${onHome ? 'is-active' : ''}`}
        >
          <Home className="h-5 w-5" strokeWidth={onHome ? 2 : 1.7} aria-hidden />
          <span>{labels.home}</span>
        </Link>
        <Link
          href={withLandingLang('/konto/kalendarz', lang)}
          aria-current={onCalendar ? 'page' : undefined}
          className={`app-mobile-bottom-nav__item ${onCalendar ? 'is-active' : ''}`}
        >
          <span className="relative">
            <CalendarDays className="h-5 w-5" strokeWidth={onCalendar ? 2 : 1.7} aria-hidden />
            {hasAvailableSlots ? (
              <span className="absolute -right-1.5 -top-1 h-2 w-2 rounded-full bg-white" aria-hidden />
            ) : null}
          </span>
          <span>{labels.calendar}</span>
        </Link>
        <Link
          href={withLandingLang('/konto/kalorie', lang)}
          aria-current={onCalories ? 'page' : undefined}
          className={`app-mobile-bottom-nav__item ${onCalories ? 'is-active' : ''}`}
        >
          <Apple className="h-5 w-5" strokeWidth={onCalories ? 2 : 1.7} aria-hidden />
          <span>{labels.calories}</span>
        </Link>
        {canChatWithYuliia ? (
          <Link
            href={withLandingLang('/konto/trener', lang)}
            aria-current={onCoach ? 'page' : undefined}
            aria-label={unreadCoachCount > 0 ? `${labels.coach} (${unreadCoachCount})` : undefined}
            className={`app-mobile-bottom-nav__item ${onCoach ? 'is-active' : ''}`}
          >
            <span className="relative">
              <MessageCircle className="h-5 w-5" strokeWidth={onCoach ? 2 : 1.7} aria-hidden />
              {unreadCoachCount > 0 ? (
                <span className="absolute -right-3 -top-1.5 min-w-[1rem] rounded-full bg-white px-1 text-center text-[0.5625rem] font-bold leading-[1rem] text-[#2f312f]">
                  {unreadCoachCount > 9 ? '9+' : unreadCoachCount}
                </span>
              ) : null}
            </span>
            <span>{labels.coach}</span>
          </Link>
        ) : null}
        <button
          type="button"
          className={`app-mobile-bottom-nav__item ${onMore || moreOpen ? 'is-active' : ''}`}
          aria-expanded={moreOpen}
          aria-controls="panel-more-sheet"
          onClick={() => setMoreOpen(true)}
        >
          <MoreHorizontal className="h-5 w-5" strokeWidth={onMore || moreOpen ? 2 : 1.7} aria-hidden />
          <span>{labels.more}</span>
        </button>
      </nav>

      {moreOpen && typeof document !== 'undefined'
        ? createPortal(
            <div
              id="panel-more-sheet"
              className="app-mobile-sheet"
              role="dialog"
              aria-modal="true"
              aria-labelledby="panel-more-title"
            >
              <button
                type="button"
                className="app-mobile-sheet__backdrop"
                aria-label="Zamknij"
                onClick={() => setMoreOpen(false)}
              />
              <div className="app-mobile-sheet__panel">
                <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/25" aria-hidden />
                <div className="mb-4 flex items-start justify-between gap-3">
                  <h2 id="panel-more-title" className="text-[1.2rem] font-semibold text-white">
                    {labels.more}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setMoreOpen(false)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/16 bg-white/8 text-white"
                    aria-label="Zamknij"
                  >
                    <X className="h-5 w-5" strokeWidth={1.8} />
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  <MoreLink
                    href={withLandingLang('/konto/wymiary', lang)}
                    label={copy.panel.nav.card}
                    Icon={Ruler}
                    active={Boolean(pathname?.startsWith('/konto/wymiary'))}
                    onClick={() => setMoreOpen(false)}
                  />
                  {isAdmin ? (
                    <MoreLink
                      href={withLandingLang('/konto/online-coaching', lang)}
                      label={copy.panel.nav.onlineCoaching}
                      Icon={Sparkles}
                      badge={copy.panel.comingSoonBadge}
                      active={Boolean(pathname?.startsWith('/konto/online-coaching'))}
                      onClick={() => setMoreOpen(false)}
                    />
                  ) : (
                    <OnlineCoachingSoonMoreButton
                      label={copy.panel.nav.onlineCoaching}
                      badge={copy.panel.comingSoonBadge}
                      message={copy.panel.onlineCoachingUnavailable}
                      Icon={Sparkles}
                    />
                  )}
                  <MoreLink
                    href={withLandingLang('/konto/ustawienia', lang)}
                    label={copy.panel.nav.settings}
                    Icon={Settings}
                    active={Boolean(pathname?.startsWith('/konto/ustawienia'))}
                    onClick={() => setMoreOpen(false)}
                  />
                  <button
                    type="button"
                    onClick={logout}
                    className="flex min-h-12 items-center gap-3 rounded-[16px] border border-white/14 bg-white/6 px-4 text-left text-[0.9375rem] font-semibold text-white"
                  >
                    <LogOut className="h-5 w-5" strokeWidth={1.7} aria-hidden />
                    {copy.nav.logout}
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}

function MoreLink({
  href,
  label,
  Icon,
  active,
  onClick,
  badge,
}: {
  href: string;
  label: string;
  Icon: typeof Ruler;
  active: boolean;
  onClick: () => void;
  badge?: string;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`flex min-h-12 items-center gap-3 rounded-[16px] border px-4 text-[0.9375rem] font-semibold ${
        active
          ? 'border-white/28 bg-white/14 text-white'
          : 'border-white/14 bg-white/6 text-white/90'
      }`}
    >
      <Icon className="h-5 w-5 shrink-0" strokeWidth={1.7} aria-hidden />
      <span className="flex min-w-0 flex-wrap items-center gap-2">
        {label}
        {badge ? <OnlineCoachingSoonBadge>{badge}</OnlineCoachingSoonBadge> : null}
      </span>
    </Link>
  );
}
