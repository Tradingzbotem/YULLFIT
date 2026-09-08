import Link from 'next/link';
import { CalendarClock } from 'lucide-react';
import type { LandingCopy } from '@/lib/landing-copy';
import { withLandingLang, type LandingLang } from '@/lib/landing-locale';
import type { UpcomingTraining } from '@/lib/konto/upcoming-training';
import { upcomingTrainingMessage } from '@/lib/upcoming-training-message';

export default function UpcomingTrainingNotice({
  booking,
  lang,
  copy,
  variant = 'hero',
  showCalendarLink = true,
}: {
  booking: UpcomingTraining;
  lang: LandingLang;
  copy: LandingCopy['panel'];
  variant?: 'hero' | 'compact';
  showCalendarLink?: boolean;
}) {
  const message = upcomingTrainingMessage(booking.date, booking.time, copy, lang);
  const href = withLandingLang(`/konto/kalendarz?month=${booking.date.slice(0, 7)}`, lang);
  const compact = variant === 'compact';

  return (
    <aside className={`landing-upcoming-training landing-help-cta-panel rounded-[24px] border ${compact ? 'px-4 py-3 sm:px-5' : 'px-5 py-4 sm:px-6'}`}>
      <div className={`flex ${compact ? 'items-center gap-3' : 'items-start gap-3.5 sm:gap-4'}`}>
        <span className="landing-help-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
          <CalendarClock className={compact ? 'h-5 w-5' : 'h-[1.35rem] w-[1.35rem]'} strokeWidth={1.7} aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-white/70">{copy.upcomingLabel}</p>
          <p className={`mt-1.5 leading-relaxed text-white ${compact ? 'text-[0.9rem]' : 'text-[1.02rem] font-medium sm:text-[1.08rem]'}`}>
            {message}
          </p>
          {showCalendarLink ? (
            <Link
              href={href}
              className="mt-2 inline-flex text-[0.8125rem] font-semibold text-white/85 underline-offset-4 transition hover:text-white hover:underline"
            >
              {copy.upcomingOpenCalendar}
            </Link>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
