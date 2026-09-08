import type { LandingLang } from '@/lib/landing-locale';
import type { FoodMicros, FoodProduct } from './types';
import { resolveFiber } from './fiber';
import { resolveMicros } from './micros';

type OffNutriments = {
  'energy-kcal_100g'?: number;
  energy_kcal_100g?: number;
  'energy-kj_100g'?: number;
  proteins_100g?: number;
  carbohydrates_100g?: number;
  fat_100g?: number;
  sugars_100g?: number;
  fiber_100g?: number;
  sodium_100g?: number;
  salt_100g?: number;
  potassium_100g?: number;
  calcium_100g?: number;
  magnesium_100g?: number;
  iron_100g?: number;
  zinc_100g?: number;
  'vitamin-a_100g'?: number;
  'vitamin-c_100g'?: number;
  'vitamin-d_100g'?: number;
  'vitamin-e_100g'?: number;
  'vitamin-b1_100g'?: number;
  'vitamin-b2_100g'?: number;
  'vitamin-b3_100g'?: number;
  'vitamin-b6_100g'?: number;
  'vitamin-b9_100g'?: number;
  'vitamin-b12_100g'?: number;
};

type OffProduct = {
  code?: string;
  product_name?: string;
  product_name_pl?: string;
  product_name_en?: string;
  product_name_ru?: string;
  brands?: string;
  nutriments?: OffNutriments;
  serving_quantity?: string | number;
  serving_size?: string;
};

type OffSearchResponse = {
  products?: OffProduct[];
};

function pickName(product: OffProduct, lang: LandingLang = 'pl'): string {
  const pl = product.product_name_pl?.trim();
  const en = product.product_name_en?.trim();
  const ru = product.product_name_ru?.trim();
  const fallback = product.product_name?.trim();
  if (lang === 'en') return en || fallback || pl || ru || '';
  if (lang === 'ru') return ru || fallback || en || pl || '';
  return pl || fallback || en || ru || '';
}

function kcalPer100g(n?: OffNutriments): number | null {
  if (!n) return null;
  const kcal = n['energy-kcal_100g'] ?? n.energy_kcal_100g;
  if (typeof kcal === 'number' && Number.isFinite(kcal)) return Math.round(kcal);
  const kj = n['energy-kj_100g'];
  if (typeof kj === 'number' && Number.isFinite(kj)) return Math.round(kj / 4.184);
  return null;
}

function num(value: number | undefined): number {
  return typeof value === 'number' && Number.isFinite(value) ? Math.round(value * 10) / 10 : 0;
}

function mineralMg(value: number | undefined): number | undefined {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) return undefined;
  return value > 0 && value < 5 ? Math.round(value * 1000 * 100) / 100 : Math.round(value * 100) / 100;
}

function microVal(value: number | undefined): number | undefined {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) return undefined;
  return Math.round(value * 100) / 100;
}

function extractOffMicros(n?: OffNutriments): Partial<FoodMicros> {
  if (!n) return {};
  const sodiumFromSalt =
    typeof n.salt_100g === 'number' && Number.isFinite(n.salt_100g) && n.salt_100g >= 0
      ? mineralMg(n.salt_100g / 2.5)
      : undefined;
  return {
    sodium: mineralMg(n.sodium_100g) ?? sodiumFromSalt,
    potassium: mineralMg(n.potassium_100g),
    calcium: mineralMg(n.calcium_100g),
    magnesium: mineralMg(n.magnesium_100g),
    iron: microVal(n.iron_100g),
    zinc: microVal(n.zinc_100g),
    vitaminA: microVal(n['vitamin-a_100g']),
    vitaminC: microVal(n['vitamin-c_100g']),
    vitaminD: microVal(n['vitamin-d_100g']),
    vitaminE: microVal(n['vitamin-e_100g']),
    vitaminB1: microVal(n['vitamin-b1_100g']),
    vitaminB2: microVal(n['vitamin-b2_100g']),
    vitaminB3: microVal(n['vitamin-b3_100g']),
    vitaminB6: microVal(n['vitamin-b6_100g']),
    vitaminB9: microVal(n['vitamin-b9_100g']),
    vitaminB12: microVal(n['vitamin-b12_100g']),
  };
}

function servingGrams(product: OffProduct): number | undefined {
  const qty = Number(product.serving_quantity);
  if (Number.isFinite(qty) && qty > 0 && qty <= 2000) return qty;
  const match = String(product.serving_size ?? '').match(/(\d+(?:[.,]\d+)?)\s*g/i);
  if (!match) return undefined;
  const grams = Number(match[1].replace(',', '.'));
  return Number.isFinite(grams) && grams > 0 ? grams : undefined;
}

export function mapOffProduct(product: OffProduct, lang: LandingLang = 'pl'): FoodProduct | null {
  const name = pickName(product, lang);
  const calories = kcalPer100g(product.nutriments);
  const code = product.code?.trim();
  if (!name || calories == null || !code) return null;

  const n = product.nutriments;
  return {
    id: `off:${code}`,
    name,
    nameEn: product.product_name_en?.trim() || undefined,
    nameRu: product.product_name_ru?.trim() || undefined,
    calories,
    protein: num(n?.proteins_100g),
    carbs: num(n?.carbohydrates_100g),
    fat: num(n?.fat_100g),
    sugar: num(n?.sugars_100g),
    fiber:
      typeof n?.fiber_100g === 'number' && Number.isFinite(n.fiber_100g)
        ? num(n.fiber_100g)
        : resolveFiber({ name }),
    micros: resolveMicros({ name, micros: extractOffMicros(n) }),
    defaultUnit: 'g',
    source: 'off',
    brand: product.brands?.split(',')[0]?.trim() || undefined,
    servingGrams: servingGrams(product),
  };
}

export async function searchOpenFoodFacts(query: string, limit = 12, lang: LandingLang = 'pl'): Promise<FoodProduct[]> {
  const q = query.trim();
  if (q.length < 2) return [];

  const url = new URL('https://world.openfoodfacts.org/cgi/search.pl');
  url.searchParams.set('search_terms', q);
  url.searchParams.set('search_simple', '1');
  url.searchParams.set('action', 'process');
  url.searchParams.set('json', '1');
  url.searchParams.set('page_size', String(limit));
  url.searchParams.set(
    'fields',
    'code,product_name,product_name_pl,product_name_en,product_name_ru,brands,nutriments,serving_quantity,serving_size',
  );

  const res = await fetch(url.toString(), {
    headers: {
      'User-Agent': 'YullFit/1.0 (https://yullfit.pl; calorie-table)',
      Accept: 'application/json',
    },
    next: { revalidate: 3600 },
  });

  if (!res.ok) return [];

  const data = (await res.json()) as OffSearchResponse;
  const seen = new Set<string>();
  const products: FoodProduct[] = [];

  for (const raw of data.products ?? []) {
    const mapped = mapOffProduct(raw, lang);
    if (!mapped || seen.has(mapped.id)) continue;
    seen.add(mapped.id);
    products.push(mapped);
    if (products.length >= limit) break;
  }

  return products;
}
