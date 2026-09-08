import type { DiaryMeals, FoodMacros, FoodMicros, FoodUnit, MealSlotId } from '@/lib/foods/types';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import type { NutritionGoals } from './DaySummary';
import DayView from './DayView';

type Copy = LandingCopy['panel']['calorieTable'];

export default function HistoryDayView({
  copy,
  lang,
  date,
  meals,
  totals,
  micros,
  goals,
  loadState,
  saveState,
  readOnly,
  lockMessage,
  onPrev,
  onNext,
  onToday,
  onDateChange,
  onAddProduct,
  onAmountChange,
  onRemove,
}: {
  copy: Copy;
  lang: LandingLang;
  date: string;
  meals: DiaryMeals;
  totals: FoodMacros;
  micros: Partial<FoodMicros>;
  goals: NutritionGoals;
  loadState: 'loading' | 'ready' | 'error';
  saveState: 'idle' | 'saving' | 'saved' | 'error';
  readOnly: boolean;
  lockMessage?: string;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onDateChange: (date: string) => void;
  onAddProduct?: (slotId: MealSlotId) => void;
  onAmountChange: (slotId: MealSlotId, key: string, amount: number, unit: FoodUnit) => void;
  onRemove: (slotId: MealSlotId, key: string) => void;
}) {
  return (
    <DayView
      copy={copy}
      lang={lang}
      date={date}
      meals={meals}
      totals={totals}
      micros={micros}
      goals={goals}
      loadState={loadState}
      saveState={saveState}
      readOnly={readOnly}
      lockMessage={lockMessage}
      onPrev={onPrev}
      onNext={onNext}
      onToday={onToday}
      onDateChange={onDateChange}
      onAddProduct={onAddProduct}
      onAmountChange={onAmountChange}
      onRemove={onRemove}
    />
  );
}
