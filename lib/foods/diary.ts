import { todayLocal } from '@/lib/calendar';
import { gramsFromAmount, scaleMacros, scaleMicros, sumMacros, sumMicros } from './catalog';
import {
  emptyDiaryMeals,
  MEAL_SLOT_IDS,
  type DiaryMeals,
  type FoodMacros,
  type FoodMicros,
  type LoggedFoodItem,
  type MealSlotId,
} from './types';

export type NutritionDiaryPayload = {
  kind: 'nutrition_diary';
  date: string;
  meals: DiaryMeals;
  totals: FoodMacros;
};

export type NutritionDayView = {
  date: string;
  meals: DiaryMeals;
  totals: FoodMacros;
};

export function emptyMacros(): FoodMacros {
  return { grams: 0, calories: 0, protein: 0, carbs: 0, fat: 0, sugar: 0, fiber: 0 };
}

export function macrosForItems(items: LoggedFoodItem[]): FoodMacros {
  return sumMacros(
    items.map((item) => scaleMacros(item.product, gramsFromAmount(item.product, item.amount, item.unit))),
  );
}

export function dayTotalsFromMeals(meals: DiaryMeals): FoodMacros {
  return sumMacros(MEAL_SLOT_IDS.map((slotId) => macrosForItems(meals[slotId])));
}

export function microsForItems(items: LoggedFoodItem[]): Partial<FoodMicros> {
  return sumMicros(
    items.map((item) => scaleMicros(item.product, gramsFromAmount(item.product, item.amount, item.unit))),
  );
}

export function dayMicrosFromMeals(meals: DiaryMeals): Partial<FoodMicros> {
  return sumMicros(MEAL_SLOT_IDS.map((slotId) => microsForItems(meals[slotId])));
}

export function normalizeDiaryMeals(input: unknown): DiaryMeals {
  const next = emptyDiaryMeals();
  if (!input || typeof input !== 'object') return next;
  const source = input as Partial<Record<MealSlotId, unknown>>;
  for (const slotId of MEAL_SLOT_IDS) {
    const items = source[slotId];
    next[slotId] = Array.isArray(items) ? items.filter(isLoggedFoodItem) : [];
  }
  return next;
}

export function isNutritionDiaryPayload(value: unknown): value is NutritionDiaryPayload {
  if (!value || typeof value !== 'object') return false;
  const payload = value as Partial<NutritionDiaryPayload>;
  return payload.kind === 'nutrition_diary' && typeof payload.date === 'string' && Boolean(payload.meals);
}

export function toNutritionDayView(date: string, payload: unknown): NutritionDayView {
  if (isNutritionDiaryPayload(payload)) {
    const meals = normalizeDiaryMeals(payload.meals);
    return {
      date,
      meals,
      totals: payload.totals ?? dayTotalsFromMeals(meals),
    };
  }

  const legacy = payload as { items?: Array<{ kcal?: number; protein?: number; carbs?: number; fat?: number; sugars?: number }> };
  const items = Array.isArray(legacy.items) ? legacy.items : [];
  const totals = items.reduce(
    (acc, item) => ({
      ...acc,
      calories: acc.calories + (Number(item.kcal) || 0),
      protein: acc.protein + (Number(item.protein) || 0),
      carbs: acc.carbs + (Number(item.carbs) || 0),
      fat: acc.fat + (Number(item.fat) || 0),
      sugar: acc.sugar + (Number(item.sugars) || 0),
    }),
    emptyMacros(),
  );
  return { date, meals: emptyDiaryMeals(), totals };
}

export function kcalFromFoodPayload(payload: unknown): number {
  return toNutritionDayView('', payload).totals.calories;
}

export function isDiaryEditable(date: string): boolean {
  return date === todayLocal();
}

export function isPastDiaryDate(date: string): boolean {
  return date < todayLocal();
}

export function isFutureDiaryDate(date: string): boolean {
  return date > todayLocal();
}

function isLoggedFoodItem(value: unknown): value is LoggedFoodItem {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<LoggedFoodItem>;
  return (
    typeof item.key === 'string' &&
    Boolean(item.product) &&
    typeof item.product === 'object' &&
    typeof item.amount === 'number' &&
    (item.unit === 'g' || item.unit === 'szt' || item.unit === 'ml')
  );
}
