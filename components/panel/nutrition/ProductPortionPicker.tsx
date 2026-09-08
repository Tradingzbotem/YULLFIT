import { Plus } from 'lucide-react';
import { formatMacro, gramsFromAmount, productName, scaleMacros, scaleMicros } from '@/lib/foods/catalog';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import { MEAL_SLOT_IDS, type FoodProduct, type FoodUnit, type MealSlotId } from '@/lib/foods/types';
import MacroGrid from './MacroGrid';
import MicroDetails from './MicroDetails';
import { StepMark } from './DiaryGuideSteps';

type Copy = LandingCopy['panel']['calorieTable'];

const GRAM_PRESETS = [50, 100, 150, 200, 250];

export function productUnits(product: FoodProduct): FoodUnit[] {
  const units: FoodUnit[] = ['g'];
  if (product.gramsPerPiece) units.push('szt');
  if (product.density) units.push('ml');
  return units;
}

export function defaultAmount(product: FoodProduct, unit: FoodUnit): number {
  if (unit === 'szt') return 1;
  if (unit === 'ml') return 100;
  return product.servingGrams || 100;
}

export default function ProductPortionPicker({
  copy,
  lang,
  product,
  amount,
  unit,
  targetSlot,
  currentStep,
  onAmountChange,
  onUnitChange,
  onTargetSlotChange,
  onAdd,
}: {
  copy: Copy;
  lang: LandingLang;
  product: FoodProduct;
  amount: number;
  unit: FoodUnit;
  targetSlot: MealSlotId;
  currentStep: 2 | 3;
  onAmountChange: (amount: number) => void;
  onUnitChange: (unit: FoodUnit) => void;
  onTargetSlotChange: (slot: MealSlotId) => void;
  onAdd: () => void;
}) {
  const portionGrams = gramsFromAmount(product, amount, unit);
  const portion = scaleMacros(product, portionGrams);
  const micros100 = scaleMicros(product, 100);
  const portionMicros = scaleMicros(product, portionGrams);

  return (
    <div className="rounded-[18px] border border-[rgba(55,58,54,0.12)] bg-white/45 p-4 sm:p-5">
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#5a6458]">{copy.selected}</p>
      <h3 className="mt-1 text-[1.15rem] font-semibold tracking-tight text-[#2f312f]">{productName(product, lang)}</h3>
      {product.brand ? <p className="mt-0.5 text-[0.8125rem] text-[#5a6458]">{product.brand}</p> : null}

      <p className="mt-4 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#5a6458]">{copy.per100}</p>
      <div className="mt-2">
        <MacroGrid copy={copy} {...product} />
      </div>
      <div className="mt-3">
        <MicroDetails copy={copy} micros={micros100} caption={`${copy.microsTitle} · ${copy.per100}`} />
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <div>
          <div className={`rounded-[16px] border p-3 ${currentStep === 2 ? 'calorie-step-focus' : 'border-transparent'}`}>
          <label htmlFor="calorie-amount" className="landing-form-label inline-flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
            <StepMark n={2} active={currentStep === 2} done={currentStep === 3} />
            {copy.portion}
          </label>
          <p className="mt-1 text-[0.78rem] text-[#5a6458]">{copy.step2Hint}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <input
              id="calorie-amount"
              type="number"
              min={0}
              step={unit === 'szt' ? 0.5 : 1}
              value={amount || ''}
              onChange={(e) => onAmountChange(Number(e.target.value) || 0)}
              className={`landing-form-input w-28 rounded-[14px] px-3 py-2.5 text-[0.9375rem] ${currentStep === 2 ? 'calorie-step-input' : ''}`}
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
              {product.servingGrams ? (
                <button
                  type="button"
                  onClick={() => {
                    onUnitChange('g');
                    onAmountChange(product.servingGrams as number);
                  }}
                  className="rounded-full bg-white/70 px-2.5 py-1 text-[0.75rem] font-semibold text-[#4a4e4a]"
                >
                  {copy.serving} · {product.servingGrams} g
                </button>
              ) : null}
            </div>
          ) : null}
          {unit !== 'g' ? (
            <p className="mt-2 text-[0.8125rem] text-[#5a6458]">
              {copy.amount}: {formatMacro(portionGrams, 0)} g
            </p>
          ) : null}
          </div>

          <div className={`mt-3 rounded-[16px] border p-3 ${currentStep === 3 ? 'calorie-step-focus' : 'border-transparent'}`}>
          <p className="landing-form-label inline-flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
            <StepMark n={3} active={currentStep === 3} />
            {copy.addTo}
          </p>
          <p className="mt-1 text-[0.78rem] text-[#5a6458]">{copy.step3Hint}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {MEAL_SLOT_IDS.map((slotId) => (
              <button
                key={slotId}
                type="button"
                onClick={() => onTargetSlotChange(slotId)}
                className={`rounded-full border px-3 py-2 text-[0.78rem] font-semibold ${
                  targetSlot === slotId
                    ? 'border-[rgba(63,66,62,0.9)] bg-[rgba(63,66,62,0.92)] text-white'
                    : 'border-[rgba(55,58,54,0.16)] bg-white/70 text-[#2f312f]'
                }`}
              >
                {copy.meals[slotId]}
              </button>
            ))}
          </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onAdd}
          className={`landing-btn-primary inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white ${
            currentStep === 3 ? 'ring-4 ring-[rgba(63,66,62,0.16)]' : ''
          }`}
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
          {copy.addToMeal}
        </button>
      </div>

      <p className="mt-5 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#5a6458]">
        {copy.forPortion} · {formatMacro(portionGrams, 0)} g
      </p>
      <div className="mt-2">
        <MacroGrid copy={copy} {...portion} highlight />
      </div>
      <div className="mt-3">
        <MicroDetails
          copy={copy}
          micros={portionMicros}
          highlight
          caption={`${copy.microsTitle} · ${copy.forPortion} · ${formatMacro(portionGrams, 0)} g`}
        />
      </div>
    </div>
  );
}
