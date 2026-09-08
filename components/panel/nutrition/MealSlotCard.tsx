import { Plus } from 'lucide-react';
import { formatMacro, gramsFromAmount, scaleMacros, sumMacros } from '@/lib/foods/catalog';
import { resolveFiber } from '@/lib/foods/fiber';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import type { FoodUnit, LoggedFoodItem, MealSlotId } from '@/lib/foods/types';
import LoggedFoodRow from './LoggedFoodRow';

type Copy = LandingCopy['panel']['calorieTable'];

export default function MealSlotCard({
  copy,
  lang,
  slotId,
  items,
  readOnly,
  onAddProduct,
  onAmountChange,
  onRemove,
}: {
  copy: Copy;
  lang: LandingLang;
  slotId: MealSlotId;
  items: LoggedFoodItem[];
  readOnly: boolean;
  onAddProduct?: (slotId: MealSlotId) => void;
  onAmountChange: (key: string, amount: number, unit: FoodUnit) => void;
  onRemove: (key: string) => void;
}) {
  const rows = items.map((item) => {
    const grams = gramsFromAmount(item.product, item.amount, item.unit);
    return {
      ...item,
      macros: scaleMacros({ ...item.product, fiber: resolveFiber(item.product) }, grams),
    };
  });
  const total = sumMacros(rows.map((row) => row.macros));

  return (
    <div className="rounded-[18px] border border-[rgba(55,58,54,0.12)] bg-white/45 p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-[1.05rem] font-semibold tracking-tight text-[#2f312f]">{copy.meals[slotId]}</h3>
        {items.length > 0 ? (
          <p className="text-[0.8125rem] font-semibold text-[#5a6458]">
            {formatMacro(total.calories, 0)} kcal
          </p>
        ) : null}
      </div>

      {items.length === 0 ? (
        <p className="mt-3 text-[0.9rem] text-[#4a4e4a]">{copy.mealEmpty}</p>
      ) : (
        <div className="mt-4 flex flex-col gap-2.5">
          {items.map((item) => (
            <LoggedFoodRow
              key={item.key}
              copy={copy}
              lang={lang}
              item={item}
              readOnly={readOnly}
              onAmountChange={(amount, unit) => onAmountChange(item.key, amount, unit)}
              onRemove={() => onRemove(item.key)}
            />
          ))}
        </div>
      )}

      {readOnly || !onAddProduct ? null : (
        <button
          type="button"
          onClick={() => onAddProduct(slotId)}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[rgba(55,58,54,0.16)] bg-white/80 px-4 py-2.5 text-[0.8125rem] font-semibold text-[#2f312f] hover:bg-white sm:w-auto"
        >
          <Plus className="h-4 w-4" strokeWidth={2} aria-hidden />
          {copy.addProduct}
        </button>
      )}
    </div>
  );
}
