import {
  MEAL_SLOT_IDS,
  type DiaryMeals,
  type FoodMacros,
  type FoodMicros,
  type FoodUnit,
  type MealSlotId,
} from '@/lib/foods/types';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import DaySummary, { type NutritionGoals } from './DaySummary';
import DiaryDateNav from './DiaryDateNav';
import MealSlotCard from './MealSlotCard';

type Copy = LandingCopy['panel']['calorieTable'];

export default function DayView({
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
    <div className="flex flex-col gap-6">
      <DiaryDateNav
        copy={copy}
        lang={lang}
        date={date}
        saveState={saveState}
        onPrev={onPrev}
        onNext={onNext}
        onToday={onToday}
        onDateChange={onDateChange}
      />

      {lockMessage ? (
        <p className="rounded-[14px] border border-[rgba(55,58,54,0.12)] bg-[rgba(63,66,62,0.06)] px-3.5 py-2.5 text-[0.85rem] font-medium text-[#4a4e4a]">
          {lockMessage}
        </p>
      ) : null}

      <DaySummary copy={copy} totals={totals} micros={micros} goals={goals} />

      {loadState === 'loading' ? (
        <p className="text-[0.9rem] text-[#5a6458]">{copy.loadingDay}</p>
      ) : (
        <div className="flex flex-col gap-5">
          {MEAL_SLOT_IDS.map((slotId) => (
            <MealSlotCard
              key={slotId}
              copy={copy}
              lang={lang}
              slotId={slotId}
              items={meals[slotId]}
              readOnly={readOnly}
              onAddProduct={onAddProduct}
              onAmountChange={(key, amount, unit) => onAmountChange(slotId, key, amount, unit)}
              onRemove={(key) => onRemove(slotId, key)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
