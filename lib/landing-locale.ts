export type LandingLang = 'pl' | 'en' | 'ru';

export const LANDING_LANGS: LandingLang[] = ['pl', 'en', 'ru'];

export function parseLandingLang(value: string | null | undefined): LandingLang {
  if (value === 'en' || value === 'ru') return value;
  return 'pl';
}

/** Ścieżka główna z opcjonalnym hash; zachowuje język w query. */
export function landingHref(lang: LandingLang, hash?: string): string {
  const h = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : '';
  if (lang === 'pl') return `/${h}`;
  return `/?lang=${lang}${h}`;
}
