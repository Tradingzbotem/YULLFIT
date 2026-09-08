import { formatDisplayTime, formatUpcomingWhen, upcomingRelativeDay } from '@/lib/calendar';
import type { LandingCopy } from '@/lib/landing-copy';
import { landingDateLocale, type LandingLang } from '@/lib/landing-locale';

function whenLabel(date: string, copy: LandingCopy['panel'], lang: LandingLang): string {
  const relative = upcomingRelativeDay(date);
  if (relative === 'today') return copy.availableSlotsWhenToday;
  if (relative === 'tomorrow') return copy.availableSlotsWhenTomorrow;
  return formatUpcomingWhen(date, landingDateLocale(lang));
}

export function availableSlotsMessage(
  count: number,
  date: string,
  time: string,
  copy: LandingCopy['panel'],
  lang: LandingLang,
): string {
  const clock = formatDisplayTime(time);
  const when = whenLabel(date, copy, lang);
  const template = count === 1 ? copy.availableSlotsOne : copy.availableSlotsMany;
  return template
    .replaceAll('{count}', String(count))
    .replaceAll('{time}', clock)
    .replaceAll('{when}', when);
}
