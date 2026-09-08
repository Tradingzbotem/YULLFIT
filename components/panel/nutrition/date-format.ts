import type { LandingLang } from '@/lib/landing-locale';

export function localeFor(lang: LandingLang) {
  return lang === 'pl' ? 'pl-PL' : lang === 'ru' ? 'ru-RU' : 'en-GB';
}

export function formatDiaryDate(date: string, lang: LandingLang) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(localeFor(lang), {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatDiaryDateShort(date: string, lang: LandingLang) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(localeFor(lang), {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatWeekRange(from: string, to: string, lang: LandingLang) {
  const start = new Date(`${from}T12:00:00`);
  const end = new Date(`${to}T12:00:00`);
  const loc = localeFor(lang);
  const startDay = start.getDate();
  const endDay = end.getDate();
  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${startDay}–${endDay} ${start.toLocaleDateString(loc, { month: 'long', year: 'numeric' })}`;
  }
  return `${start.toLocaleDateString(loc, { day: 'numeric', month: 'long' })} – ${end.toLocaleDateString(loc, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })}`;
}

export function weekdayLabels(lang: LandingLang) {
  const monday = new Date(2026, 0, 5);
  return Array.from({ length: 7 }, (_, index) =>
    new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + index).toLocaleDateString(localeFor(lang), {
      weekday: 'short',
    }),
  );
}

export function daysInRange(from: string, to: string) {
  const dates: string[] = [];
  let current = from;
  while (current <= to) {
    dates.push(current);
    const [year, month, day] = current.split('-').map(Number);
    const next = new Date(year, month - 1, day + 1);
    current = `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-${String(next.getDate()).padStart(2, '0')}`;
  }
  return dates;
}
