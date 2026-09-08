import localRaw from '@/data/products.json';
import extendedRaw from '@/data/products-extended.json';
import nameMapRaw from '@/data/product-names.json';
import type { LandingLang } from '@/lib/landing-locale';
import { FOOD_MICRO_KEYS, type FoodMacros, type FoodMicros, type FoodProduct, type FoodUnit, type RawLocalProduct } from './types';
import { resolveFiber } from './fiber';
import { resolveMicros } from './micros';

export { FOOD_MICRO_KEYS };

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

function roundMicro(n: number): number {
  return Math.round(n * 100) / 100;
}

const nameMap = nameMapRaw as Record<string, { en?: string; ru?: string }>;

const rawProducts = [...(localRaw as RawLocalProduct[]), ...(extendedRaw as RawLocalProduct[])];

function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function asUnit(value?: string): FoodUnit | undefined {
  if (value === 'g' || value === 'szt' || value === 'ml') return value;
  return undefined;
}

export function productName(product: Pick<FoodProduct, 'name' | 'nameEn' | 'nameRu'>, lang: LandingLang): string {
  if (lang === 'en') return product.nameEn || product.name;
  if (lang === 'ru') return product.nameRu || product.name;
  return product.name;
}

export function normalizeLocalProduct(raw: RawLocalProduct): FoodProduct {
  const names = nameMap[raw.name];
  return {
    id: `local:${slugify(raw.name)}`,
    name: raw.name,
    nameEn: names?.en,
    nameRu: names?.ru,
    calories: Number(raw.calories) || 0,
    protein: Number(raw.protein) || 0,
    carbs: Number(raw.carbs) || 0,
    fat: Number(raw.fat) || 0,
    sugar: Number(raw.sugar) || 0,
    fiber: typeof raw.fiber === 'number' && Number.isFinite(raw.fiber) ? raw.fiber : resolveFiber(raw),
    micros: resolveMicros(raw),
    defaultUnit: asUnit(raw.defaultUnit) ?? 'g',
    gramsPerPiece: raw.gramsPerPiece,
    density: raw.density,
    source: 'local',
  };
}

export const LOCAL_PRODUCTS: FoodProduct[] = (() => {
  const seen = new Set<string>();
  const products: FoodProduct[] = [];
  for (const raw of rawProducts) {
    const product = normalizeLocalProduct(raw);
    if (!product.name || seen.has(product.id)) continue;
    seen.add(product.id);
    products.push(product);
  }
  return products.sort((a, b) => a.name.localeCompare(b.name, 'pl'));
})();

export function productsForLang(lang: LandingLang): FoodProduct[] {
  const locale = lang === 'ru' ? 'ru' : lang === 'en' ? 'en' : 'pl';
  return [...LOCAL_PRODUCTS].sort((a, b) => productName(a, lang).localeCompare(productName(b, lang), locale));
}

function normalizeQuery(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

const QUERY_ALIASES: Record<string, string> = {
  jajka: 'jajko',
  jajek: 'jajko',
  ziemniaki: 'ziemniak',
  ziemniakow: 'ziemniak',
  pomidory: 'pomidor',
  ogorki: 'ogorek',
  kurczaka: 'kurczak',
  makaronu: 'makaron',
  chleba: 'chleb',
  mleka: 'mleko',
  sera: 'ser',
  serow: 'ser',
  owocow: 'owoc',
  warzyw: 'warzyw',
  orzechow: 'orzech',
  orzechy: 'orzech',
  ryb: 'ryb',
  ryby: 'ryb',
  chicken: 'chicken',
  eggs: 'egg',
  potatoes: 'potato',
  cheese: 'cheese',
  bread: 'bread',
  milk: 'milk',
  rice: 'rice',
  owsianka: 'płatki owsiane',
  oatmeal: 'oat',
  овсянка: 'овсян',
  tictac: 'tic tac',
  tic: 'tic tac',
  mentos: 'mentos',
  halls: 'halls',
  cukierki: 'cukierki',
  drazetki: 'drazetki',
  mietowe: 'mietow',
  яйца: 'яйц',
  курица: 'кури',
  картошка: 'картофел',
  сыр: 'сыр',
  хлеб: 'хлеб',
  молоко: 'молок',
  рис: 'рис',
};

function queryVariants(query: string): string[] {
  const parts = query.split(/\s+/).filter(Boolean);
  const variants = new Set<string>([query, ...parts]);
  for (const part of parts) {
    const alias = QUERY_ALIASES[part];
    if (alias) variants.add(alias);
    if (part.length > 4 && /[iaeoy]$/.test(part)) variants.add(part.slice(0, -1));
  }
  return [...variants];
}

export function searchLocalProducts(query: string, limit = 80, lang: LandingLang = 'pl'): FoodProduct[] {
  const q = normalizeQuery(query);
  if (!q) return productsForLang(lang).slice(0, Math.min(limit, 40));

  const variants = queryVariants(q);
  const locale = lang === 'ru' ? 'ru' : lang === 'en' ? 'en' : 'pl';
  const scored = LOCAL_PRODUCTS.map((product) => {
    const names = [product.name, product.nameEn, product.nameRu]
      .filter(Boolean)
      .map((value) => normalizeQuery(value as string));
    let score = 0;
    for (const name of names) {
      if (name === q) score = Math.max(score, 100);
      else if (name.startsWith(q)) score = Math.max(score, 80);
      else if (name.includes(q)) score = Math.max(score, 50);
      else if (variants.some((v) => v.length >= 3 && name.includes(v))) score = Math.max(score, 40);
      else if (q.split(/\s+/).every((part) => name.includes(part))) score = Math.max(score, 30);
    }
    return { product, score };
  })
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score || productName(a.product, lang).localeCompare(productName(b.product, lang), locale));

  return scored.slice(0, limit).map((row) => row.product);
}

export function scaleMacros(product: FoodProduct, grams: number): FoodMacros {
  const safeGrams = Number.isFinite(grams) && grams > 0 ? grams : 0;
  const factor = safeGrams / 100;
  return {
    grams: round1(safeGrams),
    calories: Math.round(product.calories * factor),
    protein: round1(product.protein * factor),
    carbs: round1(product.carbs * factor),
    fat: round1(product.fat * factor),
    sugar: round1(product.sugar * factor),
    fiber: round1(resolveFiber(product) * factor),
  };
}

export function gramsFromAmount(product: FoodProduct, amount: number, unit: FoodUnit): number {
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  if (unit === 'szt') return amount * (product.gramsPerPiece || 100);
  if (unit === 'ml') return amount * (product.density || 1);
  return amount;
}

export function sumMacros(rows: FoodMacros[]): FoodMacros {
  return rows.reduce(
    (acc, row) => ({
      grams: round1(acc.grams + row.grams),
      calories: acc.calories + row.calories,
      protein: round1(acc.protein + row.protein),
      carbs: round1(acc.carbs + row.carbs),
      fat: round1(acc.fat + row.fat),
      sugar: round1(acc.sugar + row.sugar),
      fiber: round1(acc.fiber + (row.fiber ?? 0)),
    }),
    { grams: 0, calories: 0, protein: 0, carbs: 0, fat: 0, sugar: 0, fiber: 0 },
  );
}

export function scaleMicros(product: FoodProduct, grams: number): Partial<FoodMicros> {
  const micros = resolveMicros(product);
  const safeGrams = Number.isFinite(grams) && grams > 0 ? grams : 0;
  const factor = safeGrams / 100;
  const scaled: Partial<FoodMicros> = {};

  for (const key of FOOD_MICRO_KEYS) {
    const value = micros[key];
    if (typeof value !== 'number' || !Number.isFinite(value)) continue;
    scaled[key] = roundMicro(value * factor);
  }

  return scaled;
}

export function sumMicros(rows: Array<Partial<FoodMicros>>): Partial<FoodMicros> {
  const total: Partial<FoodMicros> = {};

  for (const key of FOOD_MICRO_KEYS) {
    let sum = 0;
    let seen = false;
    for (const row of rows) {
      const value = row[key];
      if (typeof value !== 'number' || !Number.isFinite(value)) continue;
      sum += value;
      seen = true;
    }
    if (seen) total[key] = roundMicro(sum);
  }

  return total;
}

export function formatMacro(value: number, digits = 1): string {
  if (!Number.isFinite(value)) return '0';
  const rounded = digits === 0 ? Math.round(value) : Math.round(value * 10 ** digits) / 10 ** digits;
  return String(rounded).replace('.', ',');
}
