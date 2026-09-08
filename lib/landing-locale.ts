export type LandingLang = 'pl' | 'en' | 'ru';

export const LANDING_LANGS: LandingLang[] = ['pl', 'en', 'ru'];

export function parseLandingLang(value: string | null | undefined): LandingLang {
  if (value === 'en' || value === 'ru') return value;
  return 'pl';
}

export function landingDateLocale(lang: LandingLang): string {
  if (lang === 'en') return 'en-GB';
  if (lang === 'ru') return 'ru-RU';
  return 'pl-PL';
}

/** Ścieżka główna z opcjonalnym hash; zachowuje język w query. */
export function landingHref(lang: LandingLang, hash?: string): string {
  const h = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : '';
  if (lang === 'pl') return `/${h}`;
  return `/?lang=${lang}${h}`;
}

/** Ścieżka poza homepage z zachowanym `?lang=`. */
export function withLandingLang(path: string, lang: LandingLang): string {
  if (lang === 'pl') return path;
  const hashIndex = path.indexOf('#');
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';
  const base = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  const sep = base.includes('?') ? '&' : '?';
  return `${base}${sep}lang=${lang}${hash}`;
}
