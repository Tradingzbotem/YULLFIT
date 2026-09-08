import type { LandingLang } from './landing-locale';

export type PhoneCountry = {
  iso: string;
  dial: string;
  pl: string;
  en: string;
  ru: string;
};

export const DEFAULT_PHONE_DIAL = '+357';

export const PHONE_COUNTRIES: readonly PhoneCountry[] = [
  { iso: 'CY', dial: '+357', pl: 'Cypr', en: 'Cyprus', ru: 'Кипр' },
  { iso: 'PL', dial: '+48', pl: 'Polska', en: 'Poland', ru: 'Польша' },
  { iso: 'UA', dial: '+380', pl: 'Ukraina', en: 'Ukraine', ru: 'Украина' },
  { iso: 'GB', dial: '+44', pl: 'Wielka Brytania', en: 'United Kingdom', ru: 'Великобритания' },
  { iso: 'DE', dial: '+49', pl: 'Niemcy', en: 'Germany', ru: 'Германия' },
  { iso: 'CZ', dial: '+420', pl: 'Czechy', en: 'Czech Republic', ru: 'Чехия' },
  { iso: 'SK', dial: '+421', pl: 'Słowacja', en: 'Slovakia', ru: 'Словакия' },
  { iso: 'LT', dial: '+370', pl: 'Litwa', en: 'Lithuania', ru: 'Литва' },
  { iso: 'LV', dial: '+371', pl: 'Łotwa', en: 'Latvia', ru: 'Латвия' },
  { iso: 'EE', dial: '+372', pl: 'Estonia', en: 'Estonia', ru: 'Эстония' },
  { iso: 'GR', dial: '+30', pl: 'Grecja', en: 'Greece', ru: 'Греция' },
  { iso: 'IT', dial: '+39', pl: 'Włochy', en: 'Italy', ru: 'Италия' },
  { iso: 'ES', dial: '+34', pl: 'Hiszpania', en: 'Spain', ru: 'Испания' },
  { iso: 'FR', dial: '+33', pl: 'Francja', en: 'France', ru: 'Франция' },
  { iso: 'NL', dial: '+31', pl: 'Holandia', en: 'Netherlands', ru: 'Нидерланды' },
  { iso: 'BE', dial: '+32', pl: 'Belgia', en: 'Belgium', ru: 'Бельгия' },
  { iso: 'AT', dial: '+43', pl: 'Austria', en: 'Austria', ru: 'Австрия' },
  { iso: 'RO', dial: '+40', pl: 'Rumunia', en: 'Romania', ru: 'Румыния' },
  { iso: 'BG', dial: '+359', pl: 'Bułgaria', en: 'Bulgaria', ru: 'Болгария' },
  { iso: 'US', dial: '+1', pl: 'USA / Kanada', en: 'USA / Canada', ru: 'США / Канада' },
] as const;

const DIAL_CODES = PHONE_COUNTRIES.map((country) => country.dial).sort((a, b) => b.length - a.length);

const E164_RE = /^\+[1-9]\d{6,14}$/;

export function phoneCountryLabel(country: PhoneCountry, lang: LandingLang): string {
  return `${country[lang]} (${country.dial})`;
}

export function isKnownDialCode(dial: string): boolean {
  return PHONE_COUNTRIES.some((country) => country.dial === dial);
}

export function stripPhoneDecorations(value: string): string {
  return value.replace(/[\s\-().]/g, '');
}

function knownDialFromDigits(digits: string): string | null {
  for (const dial of DIAL_CODES) {
    if (digits.startsWith(dial.slice(1))) return dial;
  }
  return null;
}

/** Normalizes a full phone string to E.164. Rejects numbers without a country code. */
export function normalizePhoneInput(raw: string): string | null {
  const stripped = stripPhoneDecorations(raw).trim();
  if (!stripped) return null;

  let candidate = stripped;
  if (candidate.startsWith('00')) {
    candidate = `+${candidate.slice(2)}`;
  }

  if (!candidate.startsWith('+')) return null;

  if (!E164_RE.test(candidate)) return null;
  if (!knownDialFromDigits(candidate.slice(1))) return null;
  return candidate;
}

/** Builds E.164 from a selected dial code and a national number (spaces/dashes allowed). */
export function composeE164(dialCode: string, nationalRaw: string): string | null {
  if (!isKnownDialCode(dialCode)) return null;

  const stripped = stripPhoneDecorations(nationalRaw).trim();
  if (!stripped) return null;

  if (stripped.startsWith('00') || stripped.startsWith('+')) {
    return normalizePhoneInput(stripped);
  }

  const countryDigits = dialCode.slice(1);
  let national = stripped;
  if (national.startsWith(countryDigits) && national.length > countryDigits.length + 3) {
    national = national.slice(countryDigits.length);
  }
  if (national.startsWith('0') && national.length > 5) {
    national = national.slice(1);
  }
  if (!/^\d{5,12}$/.test(national)) return null;

  return normalizePhoneInput(`${dialCode}${national}`);
}
