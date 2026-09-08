import type { FoodMicros, FoodProduct, LoggedFoodItem, MealSlotId } from './types';

export type RecipeCategory = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export type RecipeIngredient = {
  name: string;
  amount: number;
  unit: string;
};

export type RecipeMicro = {
  label: string;
  nutrient?: keyof FoodMicros | 'fiber' | 'omega3';
  amount?: number;
};

export type Recipe = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: RecipeCategory;
  image: string;
  prepTimeMinutes: number;
  servings: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  micros: RecipeMicro[];
  ingredients: RecipeIngredient[];
  instructions: string[];
};

export const RECIPE_FILTERS = ['all', 'breakfast', 'lunch', 'dinner', 'snack'] as const;

export type RecipeFilter = (typeof RECIPE_FILTERS)[number];

export const RECIPE_MEAL_SLOTS = ['breakfast', 'lunch', 'dinner', 'meal2'] as const satisfies readonly MealSlotId[];

export const RECIPE_SERVING_OPTIONS = [1, 2, 3, 4] as const;

const RECIPE_SERVING_GRAMS = 100;

function microsFromRecipe(recipe: Recipe): Partial<FoodMicros> {
  const values: Partial<FoodMicros> = {};
  for (const item of recipe.micros) {
    if (!item.nutrient || item.nutrient === 'fiber' || item.nutrient === 'omega3') continue;
    if (typeof item.amount !== 'number' || !Number.isFinite(item.amount)) continue;
    values[item.nutrient] = item.amount;
  }
  return values;
}

export function recipeMicroLabels(recipe: Recipe): string {
  return recipe.micros.map((item) => item.label).join(', ');
}

export function recipeToFoodProduct(recipe: Recipe): FoodProduct {
  return {
    id: `recipe:${recipe.id}`,
    name: recipe.name,
    calories: recipe.calories,
    protein: recipe.protein,
    carbs: recipe.carbs,
    fat: recipe.fat,
    sugar: 0,
    fiber: recipe.fiber,
    micros: microsFromRecipe(recipe),
    defaultUnit: 'szt',
    gramsPerPiece: RECIPE_SERVING_GRAMS,
    servingGrams: RECIPE_SERVING_GRAMS,
    source: 'local',
  };
}

export function recipeToLoggedItem(recipe: Recipe, servings: number): LoggedFoodItem {
  const amount = Number.isFinite(servings) && servings > 0 ? servings : 1;
  return {
    key: `recipe-${recipe.id}-${Date.now()}`,
    product: recipeToFoodProduct(recipe),
    amount,
    unit: 'szt',
  };
}

export const RECIPES: Recipe[] = [
  {
    id: 'oatmeal-protein',
    slug: 'oatmeal-protein',
    name: 'Owsianka proteinowa z owocami',
    description: 'Płatki owsiane, odżywka białkowa, banan, owoce leśne, masło orzechowe',
    category: 'breakfast',
    image: '/recipes/oatmeal-protein.jpg',
    prepTimeMinutes: 10,
    servings: 1,
    calories: 420,
    protein: 32,
    carbs: 45,
    fat: 12,
    fiber: 8,
    micros: [
      { label: 'błonnik', nutrient: 'fiber', amount: 8 },
      { label: 'potas', nutrient: 'potassium', amount: 520 },
      { label: 'żelazo', nutrient: 'iron', amount: 2.4 },
    ],
    ingredients: [
      { name: 'Płatki owsiane', amount: 50, unit: 'g' },
      { name: 'Odżywka białkowa', amount: 30, unit: 'g' },
      { name: 'Banan', amount: 1, unit: 'szt' },
      { name: 'Owoce leśne', amount: 80, unit: 'g' },
      { name: 'Masło orzechowe', amount: 15, unit: 'g' },
    ],
    instructions: [
      'Zalej płatki owsiane gorącą wodą lub mlekiem i odstaw na 3–4 minuty.',
      'Wymieszaj odżywkę białkową z odrobiną wody na gładki krem i dodaj do owsianki.',
      'Pokrój banana, dodaj owoce leśne i łyżkę masła orzechowego.',
    ],
  },
  {
    id: 'veggie-omelette',
    slug: 'veggie-omelette',
    name: 'Omlet z warzywami i fetą',
    description: 'Jajka, papryka, szpinak, pomidory, ser feta, szczypiorek',
    category: 'breakfast',
    image: '/recipes/veggie-omelette.jpg',
    prepTimeMinutes: 10,
    servings: 1,
    calories: 320,
    protein: 28,
    carbs: 8,
    fat: 20,
    fiber: 2,
    micros: [
      { label: 'wit. A', nutrient: 'vitaminA', amount: 210 },
      { label: 'wit. C', nutrient: 'vitaminC', amount: 38 },
      { label: 'wapń', nutrient: 'calcium', amount: 180 },
    ],
    ingredients: [
      { name: 'Jajka', amount: 3, unit: 'szt' },
      { name: 'Papryka', amount: 50, unit: 'g' },
      { name: 'Szpinak', amount: 40, unit: 'g' },
      { name: 'Pomidory', amount: 60, unit: 'g' },
      { name: 'Ser feta', amount: 40, unit: 'g' },
      { name: 'Szczypiorek', amount: 5, unit: 'g' },
    ],
    instructions: [
      'Roztrzep jajka z szczyptą soli i pieprzu.',
      'Na patelni podsmaż paprykę, pomidory i szpinak.',
      'Wlej jajka, dodaj fetę i smaż pod przykryciem do ścięcia. Posyp szczypiorkiem.',
    ],
  },
  {
    id: 'chicken-rice',
    slug: 'chicken-rice',
    name: 'Kurczak z ryżem i warzywami',
    description: 'Pierś z kurczaka, ryż brązowy, brokuł, marchewka, oliwa z oliwek',
    category: 'lunch',
    image: '/recipes/chicken-rice.jpg',
    prepTimeMinutes: 20,
    servings: 1,
    calories: 520,
    protein: 42,
    carbs: 62,
    fat: 14,
    fiber: 6,
    micros: [
      { label: 'potas', nutrient: 'potassium', amount: 680 },
      { label: 'magnez', nutrient: 'magnesium', amount: 78 },
      { label: 'wit. C', nutrient: 'vitaminC', amount: 48 },
    ],
    ingredients: [
      { name: 'Pierś z kurczaka', amount: 150, unit: 'g' },
      { name: 'Ryż brązowy ugotowany', amount: 180, unit: 'g' },
      { name: 'Brokuł', amount: 120, unit: 'g' },
      { name: 'Marchewka', amount: 80, unit: 'g' },
      { name: 'Oliwa z oliwek', amount: 10, unit: 'ml' },
    ],
    instructions: [
      'Pokrój kurczaka i podsmaż na oliwie do złotego koloru.',
      'Ugotuj ryż brązowy według opakowania.',
      'Blanszuj brokuł i marchewkę, wymieszaj z kurczakiem i ryżem.',
    ],
  },
  {
    id: 'salmon-potatoes',
    slug: 'salmon-potatoes',
    name: 'Łosoś z ziemniakami i sałatką',
    description: 'Łosoś, ziemniaki, mix sałat, pomidor, ogórek, oliwa z oliwek',
    category: 'lunch',
    image: '/recipes/salmon-potatoes.jpg',
    prepTimeMinutes: 25,
    servings: 1,
    calories: 530,
    protein: 40,
    carbs: 50,
    fat: 18,
    fiber: 5,
    micros: [
      { label: 'kwasy omega-3', nutrient: 'omega3' },
      { label: 'wit. D', nutrient: 'vitaminD', amount: 11 },
      { label: 'potas', nutrient: 'potassium', amount: 790 },
    ],
    ingredients: [
      { name: 'Łosoś', amount: 140, unit: 'g' },
      { name: 'Ziemniaki', amount: 200, unit: 'g' },
      { name: 'Mix sałat', amount: 60, unit: 'g' },
      { name: 'Pomidor', amount: 80, unit: 'g' },
      { name: 'Ogórek', amount: 70, unit: 'g' },
      { name: 'Oliwa z oliwek', amount: 8, unit: 'ml' },
    ],
    instructions: [
      'Ugotuj ziemniaki w osolonej wodzie.',
      'Upiecz łososia w 200°C przez około 15 minut.',
      'Zrób sałatkę z mixu sałat, pomidora, ogórka i oliwy. Podawaj razem.',
    ],
  },
  {
    id: 'tuna-salad',
    slug: 'tuna-salad',
    name: 'Sałatka z tuńczykiem',
    description: 'Tuńczyk w sosie własnym, mix sałat, pomidor, ogórek, kukurydza, oliwa z oliwek',
    category: 'dinner',
    image: '/recipes/tuna-salad.jpg',
    prepTimeMinutes: 15,
    servings: 1,
    calories: 380,
    protein: 36,
    carbs: 28,
    fat: 16,
    fiber: 5,
    micros: [
      { label: 'żelazo', nutrient: 'iron', amount: 2.8 },
      { label: 'magnez', nutrient: 'magnesium', amount: 52 },
      { label: 'wit. B12', nutrient: 'vitaminB12', amount: 2.8 },
    ],
    ingredients: [
      { name: 'Tuńczyk w sosie własnym', amount: 120, unit: 'g' },
      { name: 'Mix sałat', amount: 70, unit: 'g' },
      { name: 'Pomidor', amount: 80, unit: 'g' },
      { name: 'Ogórek', amount: 70, unit: 'g' },
      { name: 'Kukurydza', amount: 60, unit: 'g' },
      { name: 'Oliwa z oliwek', amount: 8, unit: 'ml' },
    ],
    instructions: [
      'Odcedź tuńczyka i rozdrobnij widelcem.',
      'Pokrój pomidora i ogórka, dodaj kukurydzę oraz mix sałat.',
      'Wymieszaj z tuńczykiem i oliwą.',
    ],
  },
  {
    id: 'turkey-wrap',
    slug: 'turkey-wrap',
    name: 'Tortilla z indykiem',
    description: 'Tortilla pełnoziarnista, pierś z indyka, awokado, sałata, pomidor, sos jogurtowy',
    category: 'dinner',
    image: '/recipes/turkey-wrap.jpg',
    prepTimeMinutes: 15,
    servings: 1,
    calories: 450,
    protein: 34,
    carbs: 48,
    fat: 14,
    fiber: 8,
    micros: [
      { label: 'błonnik', nutrient: 'fiber', amount: 8 },
      { label: 'wit. K' },
      { label: 'potas', nutrient: 'potassium', amount: 610 },
    ],
    ingredients: [
      { name: 'Tortilla pełnoziarnista', amount: 1, unit: 'szt' },
      { name: 'Pierś z indyka', amount: 100, unit: 'g' },
      { name: 'Awokado', amount: 50, unit: 'g' },
      { name: 'Sałata', amount: 30, unit: 'g' },
      { name: 'Pomidor', amount: 60, unit: 'g' },
      { name: 'Sos jogurtowy', amount: 30, unit: 'g' },
    ],
    instructions: [
      'Podgrzej tortillę na suchej patelni.',
      'Rozsmaruj sos jogurtowy, ułóż indyka, awokado, sałatę i pomidora.',
      'Zwiń ciasno i przekrój na pół.',
    ],
  },
  {
    id: 'greek-yogurt-granola',
    slug: 'greek-yogurt-granola',
    name: 'Jogurt grecki z granolą i owocami',
    description: 'Jogurt grecki, granola, truskawki, borówki, miód',
    category: 'breakfast',
    image: '/recipes/greek-yogurt-granola.jpg',
    prepTimeMinutes: 5,
    servings: 1,
    calories: 340,
    protein: 24,
    carbs: 38,
    fat: 10,
    fiber: 5,
    micros: [
      { label: 'wapń', nutrient: 'calcium', amount: 280 },
      { label: 'błonnik', nutrient: 'fiber', amount: 5 },
      { label: 'potas', nutrient: 'potassium', amount: 420 },
    ],
    ingredients: [
      { name: 'Jogurt grecki', amount: 200, unit: 'g' },
      { name: 'Granola', amount: 30, unit: 'g' },
      { name: 'Truskawki', amount: 80, unit: 'g' },
      { name: 'Borówki', amount: 40, unit: 'g' },
      { name: 'Miód', amount: 8, unit: 'g' },
    ],
    instructions: [
      'Przełóż jogurt do miseczki.',
      'Dodaj granolę, pokrojone truskawki i borówki.',
      'Polej odrobiną miodu.',
    ],
  },
  {
    id: 'avocado-egg-toast',
    slug: 'avocado-egg-toast',
    name: 'Tost z jajkiem i awokado',
    description: 'Chleb pełnoziarnisty, jajko sadzone, awokado, pomidorki, szczypiorek',
    category: 'breakfast',
    image: '/recipes/avocado-egg-toast.jpg',
    prepTimeMinutes: 10,
    servings: 1,
    calories: 380,
    protein: 18,
    carbs: 28,
    fat: 22,
    fiber: 7,
    micros: [
      { label: 'wit. E', nutrient: 'vitaminE', amount: 3.2 },
      { label: 'potas', nutrient: 'potassium', amount: 540 },
      { label: 'błonnik', nutrient: 'fiber', amount: 7 },
    ],
    ingredients: [
      { name: 'Chleb pełnoziarnisty', amount: 1, unit: 'szt' },
      { name: 'Jajko', amount: 1, unit: 'szt' },
      { name: 'Awokado', amount: 60, unit: 'g' },
      { name: 'Pomidorki koktajlowe', amount: 50, unit: 'g' },
      { name: 'Szczypiorek', amount: 5, unit: 'g' },
    ],
    instructions: [
      'Podpraż kromkę chleba.',
      'Rozgnieć awokado, rozsmaruj na toście i usmaż jajko sadzone.',
      'Dodaj pomidorki i szczypiorek.',
    ],
  },
  {
    id: 'cottage-tomato-bowl',
    slug: 'cottage-tomato-bowl',
    name: 'Twaróg z pomidorami i szczypiorkiem',
    description: 'Twaróg chudy, pomidory, ogórek, szczypiorek, oliwa z oliwek',
    category: 'breakfast',
    image: '/recipes/cottage-tomato-bowl.jpg',
    prepTimeMinutes: 8,
    servings: 1,
    calories: 280,
    protein: 26,
    carbs: 12,
    fat: 12,
    fiber: 3,
    micros: [
      { label: 'wapń', nutrient: 'calcium', amount: 220 },
      { label: 'wit. C', nutrient: 'vitaminC', amount: 22 },
      { label: 'potas', nutrient: 'potassium', amount: 380 },
    ],
    ingredients: [
      { name: 'Twaróg chudy', amount: 200, unit: 'g' },
      { name: 'Pomidory', amount: 120, unit: 'g' },
      { name: 'Ogórek', amount: 80, unit: 'g' },
      { name: 'Szczypiorek', amount: 8, unit: 'g' },
      { name: 'Oliwa z oliwek', amount: 5, unit: 'ml' },
    ],
    instructions: [
      'Rozłóż twaróg w miseczce.',
      'Pokrój pomidory i ogórka, dodaj do twarogu.',
      'Posyp szczypiorkiem i skrop oliwą.',
    ],
  },
  {
    id: 'turkey-millet',
    slug: 'turkey-millet',
    name: 'Indyk z kaszą jaglaną i warzywami',
    description: 'Pierś z indyka, kasza jaglana, cukinia, papryka, oliwa z oliwek',
    category: 'lunch',
    image: '/recipes/turkey-millet.jpg',
    prepTimeMinutes: 25,
    servings: 1,
    calories: 490,
    protein: 40,
    carbs: 52,
    fat: 12,
    fiber: 6,
    micros: [
      { label: 'magnez', nutrient: 'magnesium', amount: 92 },
      { label: 'żelazo', nutrient: 'iron', amount: 2.6 },
      { label: 'potas', nutrient: 'potassium', amount: 640 },
    ],
    ingredients: [
      { name: 'Pierś z indyka', amount: 150, unit: 'g' },
      { name: 'Kasza jaglana ugotowana', amount: 180, unit: 'g' },
      { name: 'Cukinia', amount: 100, unit: 'g' },
      { name: 'Papryka', amount: 80, unit: 'g' },
      { name: 'Oliwa z oliwek', amount: 8, unit: 'ml' },
    ],
    instructions: [
      'Ugotuj kaszę jaglaną według opakowania.',
      'Podsmaż indyka na oliwie, dodaj cukinię i paprykę.',
      'Podawaj z kaszą.',
    ],
  },
  {
    id: 'pasta-chicken',
    slug: 'pasta-chicken',
    name: 'Makaron pełnoziarnisty z kurczakiem',
    description: 'Makaron pełnoziarnisty, pierś z kurczaka, pesto, pomidorki, szpinak',
    category: 'lunch',
    image: '/recipes/pasta-chicken.jpg',
    prepTimeMinutes: 20,
    servings: 1,
    calories: 540,
    protein: 38,
    carbs: 58,
    fat: 16,
    fiber: 9,
    micros: [
      { label: 'błonnik', nutrient: 'fiber', amount: 9 },
      { label: 'magnez', nutrient: 'magnesium', amount: 86 },
      { label: 'wit. A', nutrient: 'vitaminA', amount: 180 },
    ],
    ingredients: [
      { name: 'Makaron pełnoziarnisty suchy', amount: 70, unit: 'g' },
      { name: 'Pierś z kurczaka', amount: 120, unit: 'g' },
      { name: 'Pesto', amount: 20, unit: 'g' },
      { name: 'Pomidorki koktajlowe', amount: 80, unit: 'g' },
      { name: 'Szpinak', amount: 40, unit: 'g' },
    ],
    instructions: [
      'Ugotuj makaron al dente.',
      'Podsmaż kurczaka, dodaj pomidorki i szpinak.',
      'Wymieszaj z pesto i makaronem.',
    ],
  },
  {
    id: 'tofu-quinoa-bowl',
    slug: 'tofu-quinoa-bowl',
    name: 'Bowl z tofu, komosą i warzywami',
    description: 'Tofu, komosa ryżowa, brokuł, marchewka, sos sojowy',
    category: 'lunch',
    image: '/recipes/tofu-quinoa-bowl.jpg',
    prepTimeMinutes: 20,
    servings: 1,
    calories: 460,
    protein: 28,
    carbs: 48,
    fat: 16,
    fiber: 8,
    micros: [
      { label: 'żelazo', nutrient: 'iron', amount: 4.2 },
      { label: 'wapń', nutrient: 'calcium', amount: 240 },
      { label: 'błonnik', nutrient: 'fiber', amount: 8 },
    ],
    ingredients: [
      { name: 'Tofu', amount: 150, unit: 'g' },
      { name: 'Komosa ryżowa ugotowana', amount: 150, unit: 'g' },
      { name: 'Brokuł', amount: 100, unit: 'g' },
      { name: 'Marchewka', amount: 70, unit: 'g' },
      { name: 'Sos sojowy', amount: 10, unit: 'ml' },
    ],
    instructions: [
      'Ugotuj komosę i blanszuj brokuł z marchewką.',
      'Pokrój tofu i podsmaż na złoto.',
      'Złóż bowl i skrop sosem sojowym.',
    ],
  },
  {
    id: 'baked-cod',
    slug: 'baked-cod',
    name: 'Pieczony dorsz z warzywami',
    description: 'Dorsz, cukinia, papryka, cytryna, oliwa z oliwek',
    category: 'dinner',
    image: '/recipes/baked-cod.jpg',
    prepTimeMinutes: 25,
    servings: 1,
    calories: 390,
    protein: 38,
    carbs: 22,
    fat: 14,
    fiber: 5,
    micros: [
      { label: 'wit. D', nutrient: 'vitaminD', amount: 4.5 },
      { label: 'potas', nutrient: 'potassium', amount: 720 },
      { label: 'magnez', nutrient: 'magnesium', amount: 68 },
    ],
    ingredients: [
      { name: 'Dorsz', amount: 160, unit: 'g' },
      { name: 'Cukinia', amount: 120, unit: 'g' },
      { name: 'Papryka', amount: 90, unit: 'g' },
      { name: 'Cytryna', amount: 0.5, unit: 'szt' },
      { name: 'Oliwa z oliwek', amount: 8, unit: 'ml' },
    ],
    instructions: [
      'Ułóż dorsza i warzywa na blaszce, skrop oliwą i sokiem z cytryny.',
      'Piecz w 190°C przez około 18 minut.',
      'Podawaj od razu z pieczonymi warzywami.',
    ],
  },
  {
    id: 'buckwheat-veg',
    slug: 'buckwheat-veg',
    name: 'Kasza gryczana z pieczonymi warzywami',
    description: 'Kasza gryczana, batat, cukinia, papryka, feta',
    category: 'dinner',
    image: '/recipes/buckwheat-veg.jpg',
    prepTimeMinutes: 25,
    servings: 1,
    calories: 420,
    protein: 16,
    carbs: 58,
    fat: 14,
    fiber: 9,
    micros: [
      { label: 'magnez', nutrient: 'magnesium', amount: 110 },
      { label: 'błonnik', nutrient: 'fiber', amount: 9 },
      { label: 'żelazo', nutrient: 'iron', amount: 2.9 },
    ],
    ingredients: [
      { name: 'Kasza gryczana ugotowana', amount: 180, unit: 'g' },
      { name: 'Batat', amount: 120, unit: 'g' },
      { name: 'Cukinia', amount: 80, unit: 'g' },
      { name: 'Papryka', amount: 70, unit: 'g' },
      { name: 'Ser feta', amount: 30, unit: 'g' },
    ],
    instructions: [
      'Ugotuj kaszę gryczaną.',
      'Upiecz pokrojone warzywa w 200°C przez 20 minut.',
      'Wymieszaj z kaszą i dodaj fetę.',
    ],
  },
  {
    id: 'chicken-salad',
    slug: 'chicken-salad',
    name: 'Sałatka z kurczakiem i kaszą',
    description: 'Pierś z kurczaka, kasza pęczak, mix sałat, ogórek, oliwa z oliwek',
    category: 'dinner',
    image: '/recipes/chicken-salad.jpg',
    prepTimeMinutes: 20,
    servings: 1,
    calories: 440,
    protein: 38,
    carbs: 32,
    fat: 16,
    fiber: 6,
    micros: [
      { label: 'wit. C', nutrient: 'vitaminC', amount: 18 },
      { label: 'potas', nutrient: 'potassium', amount: 580 },
      { label: 'błonnik', nutrient: 'fiber', amount: 6 },
    ],
    ingredients: [
      { name: 'Pierś z kurczaka', amount: 130, unit: 'g' },
      { name: 'Kasza pęczak ugotowana', amount: 120, unit: 'g' },
      { name: 'Mix sałat', amount: 70, unit: 'g' },
      { name: 'Ogórek', amount: 80, unit: 'g' },
      { name: 'Oliwa z oliwek', amount: 8, unit: 'ml' },
    ],
    instructions: [
      'Podsmaż lub upiecz kurczaka i pokrój w plastry.',
      'Ugotuj kaszę pęczak i ostudź.',
      'Połącz z sałatą, ogórkiem i oliwą.',
    ],
  },
  {
    id: 'cottage-fruit',
    slug: 'cottage-fruit',
    name: 'Serek wiejski z owocami',
    description: 'Serek wiejski, truskawki, kiwi, nasiona chia',
    category: 'snack',
    image: '/recipes/cottage-fruit.jpg',
    prepTimeMinutes: 5,
    servings: 1,
    calories: 220,
    protein: 22,
    carbs: 24,
    fat: 4,
    fiber: 5,
    micros: [
      { label: 'wapń', nutrient: 'calcium', amount: 160 },
      { label: 'wit. C', nutrient: 'vitaminC', amount: 62 },
      { label: 'potas', nutrient: 'potassium', amount: 340 },
    ],
    ingredients: [
      { name: 'Serek wiejski', amount: 180, unit: 'g' },
      { name: 'Truskawki', amount: 80, unit: 'g' },
      { name: 'Kiwi', amount: 1, unit: 'szt' },
      { name: 'Nasiona chia', amount: 8, unit: 'g' },
    ],
    instructions: [
      'Przełóż serek do miseczki.',
      'Dodaj pokrojone truskawki i kiwi.',
      'Posyp nasionami chia.',
    ],
  },
  {
    id: 'hummus-veg',
    slug: 'hummus-veg',
    name: 'Hummus z warzywami',
    description: 'Hummus, marchewka, ogórek, papryka, chleb pełnoziarnisty',
    category: 'snack',
    image: '/recipes/hummus-veg.jpg',
    prepTimeMinutes: 5,
    servings: 1,
    calories: 250,
    protein: 10,
    carbs: 22,
    fat: 14,
    fiber: 7,
    micros: [
      { label: 'błonnik', nutrient: 'fiber', amount: 7 },
      { label: 'żelazo', nutrient: 'iron', amount: 2.1 },
      { label: 'magnez', nutrient: 'magnesium', amount: 48 },
    ],
    ingredients: [
      { name: 'Hummus', amount: 80, unit: 'g' },
      { name: 'Marchewka', amount: 80, unit: 'g' },
      { name: 'Ogórek', amount: 70, unit: 'g' },
      { name: 'Papryka', amount: 60, unit: 'g' },
      { name: 'Chleb pełnoziarnisty', amount: 0.5, unit: 'szt' },
    ],
    instructions: [
      'Przełóż hummus do miseczki.',
      'Pokrój warzywa w słupki.',
      'Podawaj z kromką pieczywa pełnoziarnistego.',
    ],
  },
  {
    id: 'yogurt-nuts',
    slug: 'yogurt-nuts',
    name: 'Jogurt proteinowy z orzechami',
    description: 'Jogurt skyr, orzechy włoskie, maliny, cynamon',
    category: 'snack',
    image: '/recipes/yogurt-nuts.jpg',
    prepTimeMinutes: 5,
    servings: 1,
    calories: 260,
    protein: 24,
    carbs: 16,
    fat: 12,
    fiber: 4,
    micros: [
      { label: 'wapń', nutrient: 'calcium', amount: 240 },
      { label: 'magnez', nutrient: 'magnesium', amount: 52 },
      { label: 'wit. E', nutrient: 'vitaminE', amount: 1.8 },
    ],
    ingredients: [
      { name: 'Jogurt skyr', amount: 200, unit: 'g' },
      { name: 'Orzechy włoskie', amount: 15, unit: 'g' },
      { name: 'Maliny', amount: 60, unit: 'g' },
      { name: 'Cynamon', amount: 1, unit: 'g' },
    ],
    instructions: [
      'Przełóż skyr do miseczki.',
      'Dodaj maliny i pokruszone orzechy.',
      'Posyp cynamonem.',
    ],
  },
  {
    id: 'twarog-sandwich',
    slug: 'twarog-sandwich',
    name: 'Kanapka z twarogiem i ogórkiem',
    description: 'Chleb pełnoziarnisty, twaróg, ogórek, rzodkiewka, szczypiorek',
    category: 'snack',
    image: '/recipes/twarog-sandwich.jpg',
    prepTimeMinutes: 8,
    servings: 1,
    calories: 290,
    protein: 18,
    carbs: 32,
    fat: 8,
    fiber: 6,
    micros: [
      { label: 'wapń', nutrient: 'calcium', amount: 140 },
      { label: 'błonnik', nutrient: 'fiber', amount: 6 },
      { label: 'potas', nutrient: 'potassium', amount: 310 },
    ],
    ingredients: [
      { name: 'Chleb pełnoziarnisty', amount: 2, unit: 'szt' },
      { name: 'Twaróg chudy', amount: 80, unit: 'g' },
      { name: 'Ogórek', amount: 50, unit: 'g' },
      { name: 'Rzodkiewka', amount: 30, unit: 'g' },
      { name: 'Szczypiorek', amount: 5, unit: 'g' },
    ],
    instructions: [
      'Posmaruj pieczywo twarogiem.',
      'Ułóż plastry ogórka i rzodkiewki.',
      'Posyp szczypiorkiem i złóż kanapkę.',
    ],
  },
  {
    id: 'protein-shake',
    slug: 'protein-shake',
    name: 'Shake proteinowy z bananem',
    description: 'Odżywka białkowa, banan, mleko, masło orzechowe',
    category: 'snack',
    image: '/recipes/protein-shake.jpg',
    prepTimeMinutes: 5,
    servings: 1,
    calories: 280,
    protein: 28,
    carbs: 30,
    fat: 6,
    fiber: 4,
    micros: [
      { label: 'potas', nutrient: 'potassium', amount: 480 },
      { label: 'wapń', nutrient: 'calcium', amount: 180 },
      { label: 'magnez', nutrient: 'magnesium', amount: 62 },
    ],
    ingredients: [
      { name: 'Odżywka białkowa', amount: 30, unit: 'g' },
      { name: 'Banan', amount: 1, unit: 'szt' },
      { name: 'Mleko 1,5%', amount: 200, unit: 'ml' },
      { name: 'Masło orzechowe', amount: 8, unit: 'g' },
    ],
    instructions: [
      'Wrzuć wszystkie składniki do blendera.',
      'Blenduj do gładkiej konsystencji.',
      'Przelej do szklanki i podawaj od razu.',
    ],
  },
];

const CATEGORY_ORDER: Record<RecipeCategory, number> = {
  breakfast: 0,
  lunch: 1,
  dinner: 2,
  snack: 3,
};

export function recipesByFilter(filter: RecipeFilter): Recipe[] {
  if (filter === 'all') {
    return [...RECIPES].sort((a, b) => CATEGORY_ORDER[a.category] - CATEGORY_ORDER[b.category]);
  }
  return RECIPES.filter((recipe) => recipe.category === filter);
}
