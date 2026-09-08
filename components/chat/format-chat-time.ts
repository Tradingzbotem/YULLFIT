import { landingDateLocale, type LandingLang } from '@/lib/landing-locale';

export function formatChatTime(createdAt: string | undefined, lang: LandingLang) {
  if (!createdAt) return '';
  const date = new Date(createdAt);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString(landingDateLocale(lang), {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatChatDay(day: string | undefined, lang: LandingLang) {
  if (!day) return '';
  const date = new Date(`${day}T12:00:00`);
  if (Number.isNaN(date.getTime())) return day;
  return date.toLocaleDateString(landingDateLocale(lang), {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
