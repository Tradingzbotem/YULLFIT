import type { BodyCard, BodySide, ClientBrief } from '@/lib/schemas/konto';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';

export const MEASURE_FIELDS = [
  { key: 'weightKg', copyKey: 'weight' },
  { key: 'chestCm', copyKey: 'chest' },
  { key: 'waistCm', copyKey: 'waist' },
  { key: 'abdomenCm', copyKey: 'abdomen' },
  { key: 'hipsCm', copyKey: 'hips' },
  { key: 'glutesCm', copyKey: 'glutes' },
  { key: 'thighRightCm', copyKey: 'thighR' },
  { key: 'thighLeftCm', copyKey: 'thighL' },
  { key: 'calfRightCm', copyKey: 'calfR' },
  { key: 'calfLeftCm', copyKey: 'calfL' },
  { key: 'armRightCm', copyKey: 'armR' },
  { key: 'armLeftCm', copyKey: 'armL' },
] as const satisfies ReadonlyArray<{ key: keyof BodySide; copyKey: keyof LandingCopy['panel']['rows'] }>;

export const PHOTO_FIELDS = [
  { key: 'front', copyKey: 'photoFront' },
  { key: 'right', copyKey: 'photoRight' },
  { key: 'back', copyKey: 'photoBack' },
  { key: 'left', copyKey: 'photoLeft' },
] as const;

export type PhotoSlotKey = (typeof PHOTO_FIELDS)[number]['key'];

export type BodyCardListItem = {
  id: string;
  createdAt: string;
  card: BodyCard;
};

export function photoUrlFromCard(photos: BodyCard['photos'], key: PhotoSlotKey): string | undefined {
  const value = photos?.[key];
  return typeof value === 'string' && value.trim() ? value : undefined;
}

export function isDateString(value?: string): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

export function hasMeasureValues(side?: BodySide): boolean {
  if (!side) return false;
  return MEASURE_FIELDS.some((field) => typeof side[field.key] === 'number');
}

export function cardMeasures(card: BodyCard): BodySide {
  if (hasMeasureValues(card.measures)) return card.measures ?? {};
  if (hasMeasureValues(card.after)) return card.after ?? {};
  if (hasMeasureValues(card.before)) return card.before ?? {};
  return card.measures ?? card.after ?? card.before ?? {};
}

export function cardDate(card: BodyCard): string {
  if (hasMeasureValues(card.measures) && isDateString(card.date)) return card.date;
  if (hasMeasureValues(card.after) && isDateString(card.dateAfter)) return card.dateAfter;
  if (hasMeasureValues(card.before) && isDateString(card.dateBefore)) return card.dateBefore;
  if (isDateString(card.dateAfter)) return card.dateAfter;
  if (isDateString(card.dateBefore)) return card.dateBefore;
  return isDateString(card.date) ? card.date : '';
}

export function normalizeBodyCard(card: BodyCard, fallbackName = ''): BodyCard {
  return {
    kind: 'body_card',
    date: cardDate(card),
    name: card.name || fallbackName || undefined,
    measures: cardMeasures(card),
    photos: card.photos ?? {},
  };
}

export function emptyBodyCard(name = '', date = ''): BodyCard {
  return {
    kind: 'body_card',
    date,
    name,
    measures: {},
    photos: {},
  };
}

export function countMeasures(side?: BodySide): number {
  if (!side) return 0;
  return MEASURE_FIELDS.filter((field) => typeof side[field.key] === 'number').length;
}

export function countPhotos(photos?: BodyCard['photos']): number {
  return PHOTO_FIELDS.filter((photo) => Boolean(photoUrlFromCard(photos, photo.key))).length;
}

export function sortBodyCards(items: BodyCardListItem[]): BodyCardListItem[] {
  return [...items].sort((a, b) => {
    const byDate = (b.card.date || '').localeCompare(a.card.date || '');
    if (byDate !== 0) return byDate;
    return (b.createdAt || '').localeCompare(a.createdAt || '');
  });
}

export function comparisonCard(cards: BodyCardListItem[], selectedId: string | null): BodyCard | undefined {
  if (!selectedId) return cards[0]?.card;
  const index = cards.findIndex((item) => item.id === selectedId);
  if (index < 0) return cards[0]?.card;
  return cards[index + 1]?.card;
}

export function localeForLang(lang: LandingLang) {
  return lang === 'pl' ? 'pl-PL' : lang === 'ru' ? 'ru-RU' : 'en-GB';
}

export function formatBodyCardDate(date: string, lang: LandingLang = 'pl'): string {
  if (!isDateString(date)) return date || '—';
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(localeForLang(lang), {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function emptyBrief(): ClientBrief {
  return { kind: 'brief', date: '', goals: '', restrictions: '' };
}

export function formatDelta(before?: number, after?: number): string {
  if (typeof before !== 'number' || typeof after !== 'number') return '—';
  const delta = Math.round((after - before) * 10) / 10;
  if (delta === 0) return '0';
  return delta > 0 ? `+${delta}` : `${delta}`;
}

export function numFromForm(form: FormData, name: string): number | undefined {
  const raw = String(form.get(name) ?? '').trim().replace(',', '.');
  if (!raw) return undefined;
  const n = Number(raw);
  return Number.isFinite(n) ? n : undefined;
}
