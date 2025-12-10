import type { Lang } from './types';

type Dict = Record<string, string>;

const pl: Dict = {
  ui_dashboard: 'Dashboard',
  ui_journal: 'Dziennik',
  ui_training: 'Trening',
  ui_nutrition: 'Odżywianie',
  ui_hydration: 'Woda',
  ui_sleep_stress: 'Sen',
  ui_measures_photos: 'Pomiary & Zdjęcia',
  ui_goals_plan: 'Cele & Plan',
  ui_coach: 'Trener',
  ui_add_meal: 'Dodaj posiłek',
  ui_water: 'Woda',
  ui_sleep: 'Sen',
  ui_stress: 'Stres',
  ui_saved: 'Zapisano',
  ui_today: 'Dziś',
  ui_yesterday: 'Wczoraj',
  ui_minus7: '−7',
  ui_plus7: '+7',
  ui_edit_today: 'Edytuj dzisiejszy wpis',
  ui_day: 'Dzień',
  val_required: 'Pole wymagane',
  val_number: 'Musi być liczbą',
  val_positive: 'Musi być dodatnie',
};

const en: Dict = {
  ui_dashboard: 'Dashboard',
  ui_journal: 'Journal',
  ui_training: 'Training',
  ui_nutrition: 'Nutrition',
  ui_hydration: 'Hydration',
  ui_sleep_stress: 'Sleep',
  ui_measures_photos: 'Measures & Photos',
  ui_goals_plan: 'Goals & Plan',
  ui_coach: 'Coach',
  ui_add_meal: 'Add meal',
  ui_water: 'Water',
  ui_sleep: 'Sleep',
  ui_stress: 'Stress',
  ui_saved: 'Saved',
  ui_today: 'Today',
  ui_yesterday: 'Yesterday',
  ui_minus7: '−7',
  ui_plus7: '+7',
  ui_edit_today: 'Edit today entry',
  ui_day: 'Day',
  val_required: 'Field is required',
  val_number: 'Must be a number',
  val_positive: 'Must be positive',
};

const ru: Dict = {
  ui_dashboard: 'Панель',
  ui_journal: 'Дневник',
  ui_training: 'Тренировки',
  ui_nutrition: 'Питание',
  ui_hydration: 'Вода',
  ui_sleep_stress: 'Сон',
  ui_measures_photos: 'Измерения и фото',
  ui_goals_plan: 'Цели и план',
  ui_coach: 'Тренер',
  ui_add_meal: 'Добавить прием пищи',
  ui_water: 'Вода',
  ui_sleep: 'Сон',
  ui_stress: 'Стресс',
  ui_saved: 'Сохранено',
  ui_today: 'Сегодня',
  ui_yesterday: 'Вчера',
  ui_minus7: '−7',
  ui_plus7: '+7',
  ui_edit_today: 'Редактировать запись за сегодня',
  ui_day: 'День',
  val_required: 'Обязательное поле',
  val_number: 'Должно быть числом',
  val_positive: 'Должно быть положительным',
};

const dictionaries: Record<Lang, Dict> = { pl, en, ru };

export function detectLang(): Lang {
  // Client: parse document.cookie; Server: fallback to PL
  if (typeof window !== 'undefined') {
    const cookie = document.cookie
      .split(';')
      .map((c) => c.trim())
      .find((c) => c.startsWith('lang='));
    const val = cookie?.split('=')[1] as Lang | undefined;
    if (val === 'pl' || val === 'en' || val === 'ru') return val;
  }
  return 'pl';
}

export function t(key: keyof typeof pl, lang?: Lang): string {
  const resolvedLang: Lang = (lang ?? detectLang());
  return dictionaries[resolvedLang][key] ?? key;
}

export function setLangCookie(): void {
  // Consumers should set this in a server action/route. Placeholder for API stability.
}


