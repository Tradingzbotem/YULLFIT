'use client';

import { useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import { todayLocal } from '@/lib/calendar';
import { formatMacro, gramsFromAmount, productName, scaleMacros } from '@/lib/foods/catalog';
import { MEAL_SLOT_IDS, type FoodProduct, type FoodUnit, type MealSlotId } from '@/lib/foods/types';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import { formatDiaryDateShort } from './date-format';
import { defaultAmount, productUnits } from './ProductPortionPicker';

type Copy = LandingCopy['panel']['calorieTable'];

const GRAM_PRESETS = [50, 100, 150, 200, 250];

export default function AddProductPanel({
  copy,
  lang,
  product,
  amount,
  unit,
  targetSlot,
  date,
  canAdd,
  onAmountChange,
  onUnitChange,
  onTargetSlotChange,
  onAdd,
  onClose,
}: {
  copy: Copy;
  lang: LandingLang;
  product: FoodProduct;
  amount: number;
  unit: FoodUnit;
  targetSlot: MealSlotId;
  date: string;
  canAdd: boolean;
  onAmountChange: (amount: number) => void;
  onUnitChange: (unit: FoodUnit) => void;
  onTargetSlotChange: (slot: MealSlotId) => void;
  onAdd: () => void;
  onClose: () => void;
}) {
  const portionGrams = gramsFromAmount(product, amount, unit);
  const portion = scaleMacros(product, portionGrams);
  const dateLabel =
    date === todayLocal()
      ? `${copy.today}, ${formatDiaryDateShort(date, lang)}`
      : formatDiaryDateShort(date, lang);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-3 pb-[calc(5.75rem+env(safe-area-inset-bottom,0px))] sm:items-center md:pb-3">
      <button type="button" className="absolute inset-0 cursor-default" aria-label={copy.closePanel} onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={productName(product, lang)}
        className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-auto rounded-[22px] border border-[rgba(55,58,54,0.16)] bg-[#d6d6d2] p-4 shadow-xl sm:p-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#5a6458]">{copy.selected}</p>
            <h3 className="mt-1 text-[1.15rem] font-semibold tracking-tight text-[#2f312f]">
              {productName(product, lang)}
            </h3>
            {product.brand ? <p className="mt-0.5 text-[0.8125rem] text-[#5a6458]">{product.brand}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(55,58,54,0.16)] bg-white/80 text-[#2f312f]"
            aria-label={copy.closePanel}
          >
            <X className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>

        <p className="mt-4 text-[0.8125rem] text-[#4a4e4a]">
          {copy.per100}: <span className="font-semibold text-[#2f312f]">{formatMacro(product.calories, 0)} kcal</span>
          {' · '}
          {copy.proteinShort} {formatMacro(product.protein)}
          {' · '}
          {copy.carbsShort} {formatMacro(product.carbs)}
          {' · '}
          {copy.fatShort} {formatMacro(product.fat)}
        </p>

        <label htmlFor="calorie-amount" className="landing-form-label mt-5 block text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
          {copy.amount}
        </label>
        <div className="mt-2 flex flex-wrap gap-2">
          <input
            id="calorie-amount"
            type="number"
            min={0}
            step={unit === 'szt' ? 0.5 : 1}
            value={amount || ''}
            onChange={(e) => onAmountChange(Number(e.target.value) || 0)}
            className="landing-form-input w-28 rounded-[14px] px-3 py-2.5 text-[0.9375rem]"
          />
          <div className="flex flex-wrap gap-1.5">
            {productUnits(product).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  onUnitChange(item);
                  onAmountChange(defaultAmount(product, item));
                }}
                className={`rounded-full border px-3 py-2 text-[0.78rem] font-semibold ${
                  unit === item
                    ? 'border-[rgba(63,66,62,0.9)] bg-[rgba(63,66,62,0.92)] text-white'
                    : 'border-[rgba(55,58,54,0.16)] bg-white/70 text-[#2f312f]'
                }`}
              >
                {item === 'g' ? copy.grams : item === 'szt' ? copy.pieces : copy.ml}
              </button>
            ))}
          </div>
        </div>
        {unit === 'g' ? (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {GRAM_PRESETS.map((grams) => (
              <button
                key={grams}
                type="button"
                onClick={() => onAmountChange(grams)}
                className={`rounded-full px-2.5 py-1 text-[0.75rem] font-semibold ${
                  amount === grams && unit === 'g'
                    ? 'bg-[rgba(63,66,62,0.92)] text-white'
                    : 'bg-white/70 text-[#4a4e4a]'
                }`}
              >
                {grams} g
              </button>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-[0.8125rem] text-[#5a6458]">
            {copy.amount}: {formatMacro(portionGrams, 0)} g
          </p>
        )}

        <label htmlFor="calorie-meal" className="landing-form-label mt-5 block text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
          {copy.addTo}
        </label>
        <select
          id="calorie-meal"
          value={targetSlot}
          onChange={(e) => onTargetSlotChange(e.target.value as MealSlotId)}
          className="landing-form-input mt-2 w-full rounded-[14px] px-3 py-2.5 text-[0.9375rem]"
        >
          {MEAL_SLOT_IDS.map((slotId) => (
            <option key={slotId} value={slotId}>
              {copy.meals[slotId]}
            </option>
          ))}
        </select>

        <p className="landing-form-label mt-5 text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">{copy.addDate}</p>
        <p className="mt-1 text-[0.9rem] font-semibold text-[#2f312f]">{dateLabel}</p>

        <p className="mt-3 text-[0.8125rem] text-[#5a6458]">
          {formatMacro(portionGrams, 0)} g · {formatMacro(portion.calories, 0)} kcal
        </p>

        {canAdd ? null : (
          <p className="mt-3 text-[0.82rem] text-[#5a3d3d]">{copy.dayClosed}</p>
        )}

        <button
          type="button"
          onClick={onAdd}
          disabled={!canAdd || portionGrams <= 0}
          className="landing-btn-primary mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
          {copy.addToMeal}
        </button>
      </div>
    </div>
  );
}
