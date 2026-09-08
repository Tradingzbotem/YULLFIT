import type { LandingLang } from '@/lib/landing-locale';
import type { RecipeFilter } from './recipes';

type RecipesCopy = {
  title: string;
  hint: string;
  addTo: string;
  today: string;
  addToDiary: string;
  added: string;
  addedToDiary: string;
  details: string;
  all: string;
  micros: string;
  ingredients: string;
  instructions: string;
  servings: string;
  fiber: string;
  close: string;
  favorite: string;
  unfavorite: string;
  serving: (count: number) => string;
  filterLabel: Record<RecipeFilter, string>;
};

const COPY: Record<LandingLang, RecipesCopy> = {
  pl: {
    title: 'Szybkie przepisy',
    hint: 'Szybkie przepisy do śniadania, obiadu i kolacji. Dodaj przepis do wybranego posiłku razem z makro i mikro.',
    addTo: 'Dodaj do:',
    today: 'Dzisiaj',
    addToDiary: 'Dodaj do dziennika',
    added: 'Dodano',
    addedToDiary: 'Dodano do dziennika',
    details: 'Szczegóły',
    all: 'Wszystkie',
    micros: 'mikro:',
    ingredients: 'Składniki',
    instructions: 'Sposób przygotowania',
    servings: 'Porcje',
    fiber: 'Błonnik',
    close: 'Zamknij',
    favorite: 'Dodaj do ulubionych',
    unfavorite: 'Usuń z ulubionych',
    serving: (count) => (count === 1 ? '1 porcja' : `${count} porcje`),
    filterLabel: {
      all: 'Wszystkie',
      breakfast: 'Śniadanie',
      lunch: 'Obiad',
      dinner: 'Kolacja',
      snack: 'Przekąska',
    },
  },
  en: {
    title: 'Quick recipes',
    hint: 'Quick recipes for breakfast, lunch and dinner. Add a recipe to a meal with macros and micros.',
    addTo: 'Add to:',
    today: 'Today',
    addToDiary: 'Add to diary',
    added: 'Added',
    addedToDiary: 'Added to diary',
    details: 'Details',
    all: 'All',
    micros: 'micros:',
    ingredients: 'Ingredients',
    instructions: 'Instructions',
    servings: 'Servings',
    fiber: 'Fiber',
    close: 'Close',
    favorite: 'Add to favorites',
    unfavorite: 'Remove from favorites',
    serving: (count) => (count === 1 ? '1 serving' : `${count} servings`),
    filterLabel: {
      all: 'All',
      breakfast: 'Breakfast',
      lunch: 'Lunch',
      dinner: 'Dinner',
      snack: 'Snack',
    },
  },
  ru: {
    title: 'Быстрые рецепты',
    hint: 'Быстрые рецепты на завтрак, обед и ужин. Добавьте рецепт в приём пищи вместе с макро и микро.',
    addTo: 'Добавить в:',
    today: 'Сегодня',
    addToDiary: 'Добавить в дневник',
    added: 'Добавлено',
    addedToDiary: 'Добавлено в дневник',
    details: 'Подробнее',
    all: 'Все',
    micros: 'микро:',
    ingredients: 'Ингредиенты',
    instructions: 'Приготовление',
    servings: 'Порции',
    fiber: 'Клетчатка',
    close: 'Закрыть',
    favorite: 'В избранное',
    unfavorite: 'Убрать из избранного',
    serving: (count) => (count === 1 ? '1 порция' : `${count} порции`),
    filterLabel: {
      all: 'Все',
      breakfast: 'Завтрак',
      lunch: 'Обед',
      dinner: 'Ужин',
      snack: 'Перекус',
    },
  },
};

export function getRecipesCopy(lang: LandingLang): RecipesCopy {
  return COPY[lang] ?? COPY.pl;
}
