export type FoodUnit = 'g' | 'szt' | 'ml';

export type FoodMicros = {
  sodium: number; // mg
  potassium: number; // mg
  calcium: number; // mg
  magnesium: number; // mg
  iron: number; // mg
  zinc: number; // mg
  vitaminA: number; // µg
  vitaminC: number; // mg
  vitaminD: number; // µg
  vitaminE: number; // mg
  vitaminB1: number; // mg
  vitaminB2: number; // mg
  vitaminB3: number; // mg
  vitaminB6: number; // mg
  vitaminB9: number; // µg
  vitaminB12: number; // µg
};

export const FOOD_MICRO_KEYS = [
  'sodium',
  'potassium',
  'calcium',
  'magnesium',
  'iron',
  'zinc',
  'vitaminA',
  'vitaminC',
  'vitaminD',
  'vitaminE',
  'vitaminB1',
  'vitaminB2',
  'vitaminB3',
  'vitaminB6',
  'vitaminB9',
  'vitaminB12',
] as const satisfies readonly (keyof FoodMicros)[];

export type FoodProduct = {
  id: string;
  name: string;
  nameEn?: string;
  nameRu?: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  sugar: number;
  fiber?: number;
  micros?: Partial<FoodMicros>;
  defaultUnit?: FoodUnit;
  gramsPerPiece?: number;
  density?: number;
  source: 'local' | 'off';
  brand?: string;
  servingGrams?: number;
};

export type FoodMacros = {
  grams: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  sugar: number;
  fiber: number;
};

export type RawLocalProduct = {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  sugar: number;
  fiber?: number;
  micros?: Partial<FoodMicros>;
  defaultUnit?: string;
  gramsPerPiece?: number;
  density?: number;
};

export const MEAL_SLOT_IDS = ['breakfast', 'snack', 'lunch', 'meal2', 'meal3', 'dinner'] as const;

export type MealSlotId = (typeof MEAL_SLOT_IDS)[number];

export type LoggedFoodItem = {
  key: string;
  product: FoodProduct;
  amount: number;
  unit: FoodUnit;
};

export type DiaryMeals = Record<MealSlotId, LoggedFoodItem[]>;

export function emptyDiaryMeals(): DiaryMeals {
  return {
    breakfast: [],
    snack: [],
    lunch: [],
    meal2: [],
    meal3: [],
    dinner: [],
  };
}
