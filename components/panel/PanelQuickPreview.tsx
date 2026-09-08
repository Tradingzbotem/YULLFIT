import Link from 'next/link';
import { ArrowRight, CalendarDays, ChevronRight, MessageCircle, Scale, Utensils } from 'lucide-react';
import { formatDisplayTime, todayLocal } from '@/lib/calendar';
import type { PanelHomePreview } from '@/app/(site)/konto/actions';
import type { UnreadCoachMessage } from '@/lib/konto/coach-inbox';
import type { LandingCopy } from '@/lib/landing-copy';
import { landingDateLocale, withLandingLang, type LandingLang } from '@/lib/landing-locale';
import { formatDiaryDate, formatDiaryDateShort } from '@/components/panel/nutrition/date-format';

function capitalize(value: string) {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function formatTrainingWhen(date: string, time: string, lang: LandingLang) {
  const [year, month, day] = date.split('-').map(Number);
  const weekday = new Date(year, month - 1, day).toLocaleDateString(landingDateLocale(lang), {
    weekday: 'long',
  });
  return `${capitalize(weekday)}, ${formatDisplayTime(time)}`;
}

function formatWeight(value: number, lang: LandingLang) {
  return `${new Intl.NumberFormat(landingDateLocale(lang), {
    maximumFractionDigits: 1,
  }).format(value)} kg`;
}

function formatKcal(value: number, lang: LandingLang) {
  return new Intl.NumberFormat(landingDateLocale(lang), { maximumFractionDigits: 0 }).format(value);
}

export default function PanelQuickPreview({
  lang,
  copy,
  preview,
  unreadCoachMessage,
  canChatWithYuliia,
}: {
  lang: LandingLang;
  copy: LandingCopy['panel'];
  preview: PanelHomePreview;
  unreadCoachMessage?: UnreadCoachMessage | null;
  canChatWithYuliia: boolean;
}) {
  const overview = copy.overview;
  const todayStamp = todayLocal();
  const calorieRatio =
    preview.targetCalories > 0
      ? Math.min(Math.max(preview.todayCalories, 0) / preview.targetCalories, 1)
      : 0;
  const unreadCount = unreadCoachMessage?.count ?? 0;

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 className="text-[1.05rem] font-semibold tracking-tight text-white sm:text-[1.125rem]">
          {overview.quickPreview}
        </h2>
        <p className="text-[0.75rem] text-white/55">{capitalize(formatDiaryDate(todayStamp, lang))}</p>
      </div>

      <div className="panel-quick-preview">
        <Link
          href={withLandingLang('/konto/kalendarz', lang)}
          className="panel-quick-card landing-help-card landing-card-tilt"
        >
          <span className="landing-help-icon panel-quick-card__icon">
            <CalendarDays className="h-4 w-4" strokeWidth={1.7} aria-hidden />
          </span>
          <span className="panel-quick-card__body">
            <span className="panel-quick-card__label">{overview.nextTraining}</span>
            <span className="panel-quick-card__value">
              {preview.upcoming
                ? formatTrainingWhen(preview.upcoming.date, preview.upcoming.time, lang)
                : overview.nextTrainingEmpty}
            </span>
            {preview.upcoming ? (
              <span className="panel-quick-card__meta">{overview.personalTraining}</span>
            ) : null}
          </span>
          <ChevronRight className="panel-quick-card__chevron" strokeWidth={1.7} aria-hidden />
        </Link>

        <Link
          href={withLandingLang('/konto/kalorie', lang)}
          className="panel-quick-card landing-help-card landing-card-tilt"
        >
          <span className="landing-help-icon panel-quick-card__icon">
            <Utensils className="h-4 w-4" strokeWidth={1.7} aria-hidden />
          </span>
          <span className="panel-quick-card__body">
            <span className="panel-quick-card__label">{overview.today}</span>
            <span className="panel-quick-card__value">
              {formatKcal(preview.todayCalories, lang)} / {formatKcal(preview.targetCalories, lang)} kcal
            </span>
            <span className="panel-quick-card__bar" aria-hidden>
              <span style={{ width: `${calorieRatio * 100}%` }} />
            </span>
          </span>
          <ChevronRight className="panel-quick-card__chevron" strokeWidth={1.7} aria-hidden />
        </Link>

        <Link
          href={withLandingLang('/konto/wymiary', lang)}
          className="panel-quick-card landing-help-card landing-card-tilt"
        >
          <span className="landing-help-icon panel-quick-card__icon">
            <Scale className="h-4 w-4" strokeWidth={1.7} aria-hidden />
          </span>
          <span className="panel-quick-card__body">
            <span className="panel-quick-card__label">{overview.lastMeasure}</span>
            <span className="panel-quick-card__value">
              {typeof preview.lastWeightKg === 'number'
                ? formatWeight(preview.lastWeightKg, lang)
                : overview.lastMeasureEmpty}
            </span>
            {preview.lastMeasureDate ? (
              <span className="panel-quick-card__meta">
                {formatDiaryDateShort(preview.lastMeasureDate, lang)}
              </span>
            ) : null}
          </span>
          <ChevronRight className="panel-quick-card__chevron" strokeWidth={1.7} aria-hidden />
        </Link>

        {canChatWithYuliia ? (
          <Link
            href={withLandingLang('/konto/trener', lang)}
            className="panel-quick-card landing-help-card landing-card-tilt"
            aria-label={
              unreadCount > 0
                ? `${overview.newMessage} (${unreadCount})`
                : overview.noNewMessages
            }
          >
            <span className="landing-help-icon panel-quick-card__icon">
              <MessageCircle className="h-4 w-4" strokeWidth={1.7} aria-hidden />
              {unreadCount > 0 ? (
                <span className="panel-quick-card__badge">{unreadCount > 9 ? '9+' : unreadCount}</span>
              ) : null}
            </span>
            <span className="panel-quick-card__body">
              {unreadCoachMessage ? (
                <>
                  <span className="panel-quick-card__label">{overview.newMessage}</span>
                  <span className="panel-quick-card__value">{overview.fromCoach}</span>
                  <span className="panel-quick-card__meta">{unreadCoachMessage.preview}</span>
                </>
              ) : (
                <>
                  <span className="panel-quick-card__label">{copy.message}</span>
                  <span className="panel-quick-card__value">{overview.noNewMessages}</span>
                </>
              )}
            </span>
            <ChevronRight className="panel-quick-card__chevron" strokeWidth={1.7} aria-hidden />
          </Link>
        ) : null}

        {preview.canBook ? (
          <Link
            href={withLandingLang('/konto/kalendarz', lang)}
            className="panel-quick-card panel-quick-card--cta landing-card-tilt"
          >
            <span className="panel-quick-card__icon panel-quick-card__icon--cta">
              <CalendarDays className="h-4 w-4" strokeWidth={1.7} aria-hidden />
            </span>
            <span className="panel-quick-card__body">
              <span className="panel-quick-card__cta-label">{copy.availableSlotsCta}</span>
            </span>
            <ArrowRight className="panel-quick-card__chevron panel-quick-card__chevron--cta" strokeWidth={1.8} aria-hidden />
          </Link>
        ) : null}
      </div>
    </section>
  );
}
