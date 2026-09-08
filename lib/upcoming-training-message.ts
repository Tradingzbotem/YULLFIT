import { formatDisplayTime, formatUpcomingWhen, upcomingRelativeDay } from '@/lib/calendar';
import type { LandingCopy } from '@/lib/landing-copy';
import { landingDateLocale, type LandingLang } from '@/lib/landing-locale';

export function upcomingTrainingMessage(
  date: string,
  time: string,
  copy: LandingCopy['panel'],
  lang: LandingLang,
): string {
  const clock = formatDisplayTime(time);
  const relative = upcomingRelativeDay(date);
  if (relative === 'today') return copy.upcomingToday.replaceAll('{time}', clock);
  if (relative === 'tomorrow') return copy.upcomingTomorrow.replaceAll('{time}', clock);
  return copy.upcomingLater
    .replaceAll('{time}', clock)
    .replaceAll('{when}', formatUpcomingWhen(date, landingDateLocale(lang)));
}
