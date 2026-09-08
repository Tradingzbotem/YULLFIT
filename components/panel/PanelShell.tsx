'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { getLandingCopy } from '@/lib/landing-copy';
import { parseLandingLang, withLandingLang } from '@/lib/landing-locale';
import PanelHeaderActions from '@/components/panel/PanelHeaderActions';
import AvailableSlotsNotice from '@/components/panel/AvailableSlotsNotice';
import UpcomingTrainingNotice from '@/components/panel/UpcomingTrainingNotice';
import CoachInboxPoller from '@/components/panel/CoachInboxPoller';
import PanelMobileBottomNav from '@/components/panel/mobile/PanelMobileBottomNav';
import {
  OnlineCoachingSoonBadge,
  OnlineCoachingSoonNavButton,
} from '@/components/panel/OnlineCoachingComingSoonItem';
import { panelPageKey } from '@/lib/mobile-chrome';
import type { AvailableSlotsSummary, UpcomingTraining } from '@/lib/konto/upcoming-training';
import type { UnreadCoachMessage } from '@/lib/konto/coach-inbox';
import type { PanelNotification } from '@/lib/konto/panel-notification-types';
import type { PanelHeaderUser } from '@/lib/konto/panel-user';

const LINKS = [
  { href: '/konto', key: 'overview' as const },
  { href: '/konto/kalendarz', key: 'calendar' as const },
  { href: '/konto/wymiary', key: 'card' as const },
  { href: '/konto/kalorie', key: 'calories' as const },
  { href: '/konto/online-coaching', key: 'onlineCoaching' as const },
  { href: '/konto/trener', key: 'coach' as const },
];

export default function PanelShell({
  children,
  upcoming,
  availableSlots,
  unreadCoachMessage,
  headerUser = null,
  notifications = [],
  canChatWithYuliia = false,
}: {
  children: React.ReactNode;
  upcoming?: UpcomingTraining | null;
  availableSlots?: AvailableSlotsSummary | null;
  unreadCoachMessage?: UnreadCoachMessage | null;
  headerUser?: PanelHeaderUser | null;
  notifications?: PanelNotification[];
  canChatWithYuliia?: boolean;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lang = parseLandingLang(searchParams.get('lang'));
  const c = getLandingCopy(lang).panel;
  const onHome = pathname === '/konto';
  const onChat = Boolean(pathname?.startsWith('/konto/trener')) && canChatWithYuliia;
  const unreadCoachCount = canChatWithYuliia && !onChat ? unreadCoachMessage?.count ?? 0 : 0;
  const pageKey = panelPageKey(pathname);
  const isAdmin = Boolean(headerUser?.isAdmin);
  const links = canChatWithYuliia ? LINKS : LINKS.filter((item) => item.key !== 'coach');
  return (
    <main
      className={`landing-page min-h-screen w-full px-3 pb-[calc(5.75rem+env(safe-area-inset-bottom,0px))] pt-5 antialiased sm:px-5 md:pb-16 md:pt-28${
        onChat ? ' panel-mobile-chat' : ''
      }`}
    >
      {canChatWithYuliia ? <CoachInboxPoller unreadId={unreadCoachMessage?.id ?? null} toastMessage={c.newCoachMessage} /> : null}
      <div className={`landing-glass-shell mx-auto w-full ${onHome ? 'max-w-[1240px] overflow-x-visible' : 'max-w-[1120px]'}`}>
        {onHome ? null : (
          <header className="hidden md:block">
            <div>
              <p className="landing-section-intro__label text-[0.6875rem] font-semibold uppercase tracking-[0.14em]">
                YullFit
              </p>
              <h1 className="mt-1 text-[1.55rem] font-semibold tracking-tight text-white sm:text-[1.75rem]">
                {c.title}
              </h1>
            </div>
          </header>
        )}
        {!onChat ? (
          <div className="mb-4 flex items-center justify-between gap-3 md:hidden">
            <p className="text-[1.05rem] font-semibold tracking-tight text-white">
              {onHome ? c.title : c.nav[pageKey]}
            </p>
            <PanelHeaderActions
              variant="panel"
              compact
              lang={lang}
              user={headerUser}
              notifications={notifications}
            />
          </div>
        ) : null}
        {onHome ? null : (
          <div className="mt-5 hidden md:block">
            <nav className="landing-panel-subnav" aria-label={c.title}>
              {links.map((item) => {
                const active = item.href === '/konto' ? pathname === '/konto' : pathname?.startsWith(item.href);
                if (item.key === 'onlineCoaching' && !isAdmin) {
                  return (
                    <OnlineCoachingSoonNavButton
                      key={item.href}
                      label={c.nav.onlineCoaching}
                      badge={c.comingSoonBadge}
                      message={c.onlineCoachingUnavailable}
                    />
                  );
                }
                const unreadCoach = item.key === 'coach' && unreadCoachCount > 0;
                return (
                  <Link
                    key={item.href}
                    href={withLandingLang(item.href, lang)}
                    className={unreadCoach ? 'has-unread' : undefined}
                    aria-current={active ? 'page' : undefined}
                    aria-label={unreadCoach ? `${c.nav[item.key]} (${unreadCoachCount})` : undefined}
                  >
                    {c.nav[item.key]}
                    {item.key === 'onlineCoaching' ? <OnlineCoachingSoonBadge>{c.comingSoonBadge}</OnlineCoachingSoonBadge> : null}
                    {item.key === 'calendar' && availableSlots ? (
                      <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[rgba(176,208,168,0.95)] align-middle" aria-hidden />
                    ) : null}
                    {unreadCoach ? (
                      <span className="admin-nav-count" title={c.newCoachMessageLabel}>
                        {unreadCoachCount > 9 ? '9+' : unreadCoachCount}
                      </span>
                    ) : null}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
        {!onChat && !onHome && (upcoming || availableSlots) ? (
          <div className="mt-5 flex flex-col gap-3">
            {upcoming ? (
              <UpcomingTrainingNotice
                booking={upcoming}
                lang={lang}
                copy={c}
                variant="compact"
                showCalendarLink={!pathname?.startsWith('/konto/kalendarz')}
              />
            ) : null}
            {availableSlots && !pathname?.startsWith('/konto/kalendarz') ? (
              <AvailableSlotsNotice
                summary={availableSlots}
                lang={lang}
                copy={c}
                variant="compact"
              />
            ) : null}
          </div>
        ) : null}
        <div className={onChat ? 'md:mt-7' : onHome ? 'mt-1 md:mt-2' : 'mt-7'}>{children}</div>
      </div>
      <PanelMobileBottomNav
        hasAvailableSlots={Boolean(availableSlots)}
        unreadCoachCount={unreadCoachCount}
        canChatWithYuliia={canChatWithYuliia}
        isAdmin={isAdmin}
      />
    </main>
  );
}
