import Link from 'next/link';
import { Apple, CalendarDays, ChevronRight, MessageCircle, Ruler, Settings, Sparkles } from 'lucide-react';
import type { LandingCopy } from '@/lib/landing-copy';
import { withLandingLang, type LandingLang } from '@/lib/landing-locale';
import type { PanelHomePreview, PanelSnapshot } from '@/app/(site)/konto/actions';
import type { UnreadCoachMessage } from '@/lib/konto/coach-inbox';
import type { AvailableSlotsSummary } from '@/lib/konto/upcoming-training';
import {
  OnlineCoachingSoonBadge,
  OnlineCoachingSoonTile,
} from '@/components/panel/OnlineCoachingComingSoonItem';
import PanelQuickPreview from '@/components/panel/PanelQuickPreview';

const LEFT_TILES = [
  { href: '/konto/kalendarz', key: 'calendar' as const, Icon: CalendarDays },
  { href: '/konto/kalorie', key: 'calories' as const, Icon: Apple },
  { href: '/konto/trener', key: 'coach' as const, Icon: MessageCircle },
] as const;

const RIGHT_TILES = [
  { href: '/konto/wymiary', key: 'card' as const, Icon: Ruler },
  { href: '/konto/online-coaching', key: 'onlineCoaching' as const, Icon: Sparkles },
  { href: '/konto/ustawienia', key: 'settings' as const, Icon: Settings },
] as const;

export default function PanelHome({
  lang,
  copy,
  data,
  preview,
  availableSlots,
  unreadCoachMessage,
  canChatWithYuliia = false,
  isAdmin = false,
}: {
  lang: LandingLang;
  copy: LandingCopy['panel'];
  data: PanelSnapshot;
  preview: PanelHomePreview;
  availableSlots?: AvailableSlotsSummary | null;
  unreadCoachMessage?: UnreadCoachMessage | null;
  canChatWithYuliia?: boolean;
  isAdmin?: boolean;
}) {
  const hello = data.name ? `${copy.hello}, ${data.name}` : copy.hello;
  const leftTiles = canChatWithYuliia ? LEFT_TILES : LEFT_TILES.filter((tile) => tile.key !== 'coach');

  function renderTile(tile: (typeof LEFT_TILES)[number] | (typeof RIGHT_TILES)[number]) {
    const { href, key, Icon } = tile;
    const highlightCalendar = key === 'calendar' && availableSlots;
    const highlightCalories = key === 'calories';
    const highlightCoach = key === 'coach' && unreadCoachMessage;
    if (key === 'onlineCoaching' && !isAdmin) {
      return (
        <OnlineCoachingSoonTile
          key={href}
          title={copy.tiles.onlineCoaching.title}
          desc={copy.tiles.onlineCoaching.desc}
          badge={copy.comingSoonBadge}
          message={copy.onlineCoachingUnavailable}
        />
      );
    }
    return (
      <Link
        key={href}
        href={withLandingLang(href, lang)}
        aria-label={highlightCoach ? `${copy.tiles[key].title} (${unreadCoachMessage?.count ?? 0})` : undefined}
        className={`landing-help-card landing-card-tilt panel-home-tile flex w-full items-center gap-4 rounded-[24px] border p-5 sm:p-6 ${highlightCalendar ? 'landing-available-slots' : ''} ${highlightCalories ? 'landing-nutrition-diary' : ''} ${highlightCoach ? 'landing-new-coach-message' : ''}`}
      >
        <span className="landing-help-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
          <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-[1.02rem] font-semibold text-white">{copy.tiles[key].title}</span>
            {key === 'onlineCoaching' ? <OnlineCoachingSoonBadge>{copy.comingSoonBadge}</OnlineCoachingSoonBadge> : null}
            {highlightCalendar ? (
              <span className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.08em] text-white/85">
                {copy.availableSlotsLabel}
              </span>
            ) : null}
            {highlightCalories ? (
              <span className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.08em] text-white/85">
                {copy.freeNutritionBadge}
              </span>
            ) : null}
            {highlightCoach ? (
              <span className="admin-nav-count" title={copy.newCoachMessageLabel}>
                {(unreadCoachMessage?.count ?? 0) > 9 ? '9+' : unreadCoachMessage?.count}
              </span>
            ) : null}
          </span>
          <span className="mt-1 block text-[0.875rem] leading-relaxed text-white/75">{copy.tiles[key].desc}</span>
        </span>
        <ChevronRight className="hidden h-5 w-5 shrink-0 text-white/30 sm:block" strokeWidth={1.6} aria-hidden />
      </Link>
    );
  }

  return (
    <div className="panel-home flex flex-col gap-8 sm:gap-10">
      <p className="landing-section-intro__label hidden text-[0.6875rem] font-semibold uppercase tracking-[0.18em] md:block">
        {copy.title}
      </p>

      <div className="panel-home-hero">
        <header className="landing-section-intro max-w-none min-w-0 text-left">
          <p className="landing-section-intro__label text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-white/90">
            {copy.eyebrow}
          </p>
          <h2 className="landing-section-intro__title mt-2 text-[1.85rem] font-semibold tracking-tight text-white sm:text-[2.15rem]">
            {hello}
          </h2>
          <p className="landing-section-intro__subtitle mt-3 max-w-[38rem] text-[0.95rem] leading-relaxed text-white/88 sm:text-[1.02rem]">
            {copy.subtitle}
          </p>
        </header>
        <div className="panel-home-signature" aria-hidden>
          <p className="panel-home-signature__text">
            <span>{copy.overview.signatureLine1}</span>
            <span>{copy.overview.signatureLine2}</span>
          </p>
          <svg
            className="panel-home-signature__heart"
            viewBox="0 0 32 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16 24.2C16 24.2 3.8 16.4 3.8 9.8C3.8 6.2 6.6 3.8 9.8 3.8C12.2 3.8 14.2 5.2 16 7.6C17.8 5.2 19.8 3.8 22.2 3.8C25.4 3.8 28.2 6.2 28.2 9.8C28.2 16.4 16 24.2 16 24.2Z"
              stroke="currentColor"
              strokeWidth="1.15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <PanelQuickPreview
        lang={lang}
        copy={copy}
        preview={preview}
        unreadCoachMessage={unreadCoachMessage}
        canChatWithYuliia={canChatWithYuliia}
      />

      <section className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-4">{leftTiles.map(renderTile)}</div>
        <div className="flex flex-col gap-4">{RIGHT_TILES.map(renderTile)}</div>
      </section>

      <footer className="panel-home-brand">
        <p>{copy.overview.footerLeft}</p>
        <p>{copy.overview.footerRight}</p>
      </footer>
    </div>
  );
}
