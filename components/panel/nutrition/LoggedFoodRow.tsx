'use client';

import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { formatMacro, gramsFromAmount, productName, scaleMacros, scaleMicros } from '@/lib/foods/catalog';
import { resolveFiber } from '@/lib/foods/fiber';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import type { FoodUnit, LoggedFoodItem } from '@/lib/foods/types';
import MicroDetails from './MicroDetails';

type Copy = LandingCopy['panel']['calorieTable'];

export default function LoggedFoodRow({
  copy,
  lang,
  item,
  readOnly,
  onAmountChange,
  onRemove,
}: {
  copy: Copy;
  lang: LandingLang;
  item: LoggedFoodItem;
  readOnly: boolean;
  onAmountChange: (amount: number, unit: FoodUnit) => void;
  onRemove: () => void;
}) {
  const [open, setOpen] = useState(false);
  const grams = gramsFromAmount(item.product, item.amount, item.unit);
  const macros = scaleMacros({ ...item.product, fiber: resolveFiber(item.product) }, grams);
  const micros = scaleMicros(item.product, grams);
  const unitLabel = item.unit === 'g' ? copy.grams : item.unit === 'szt' ? copy.pieces : copy.ml;

  return (
    <article className="rounded-[16px] border border-[rgba(55,58,54,0.12)] bg-white/50 p-3 sm:p-3.5">
      <div className="flex items-start justify-between gap-3">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="min-w-0 flex-1 text-left"
        >
          <h4 className="text-[0.9rem] font-semibold tracking-tight text-[#2f312f]">
            {productName(item.product, lang)}
          </h4>
          <p className="mt-0.5 text-[0.78rem] text-[#5a6458]">
            {formatMacro(macros.grams, 0)} {copy.grams} · {formatMacro(macros.calories, 0)} kcal
          </p>
        </button>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="rounded-full border border-[rgba(55,58,54,0.16)] bg-white/80 px-2.5 py-1.5 text-[0.72rem] font-semibold text-[#5a6458] hover:bg-white"
            aria-expanded={open}
          >
            {open ? copy.hideDetails : copy.details}
          </button>
          {readOnly ? null : (
            <button
              type="button"
              onClick={onRemove}
              className="inline-flex items-center gap-1 rounded-full border border-[rgba(55,58,54,0.16)] bg-white/80 px-2.5 py-1.5 text-[0.72rem] font-semibold text-[#5a3d3d] hover:bg-white"
            >
              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden />
              {copy.remove}
            </button>
          )}
        </div>
      </div>

      {open ? (
        <div className="mt-3 border-t border-[rgba(55,58,54,0.1)] pt-3">
          {readOnly ? null : (
            <label className="mb-3 flex items-center gap-1.5">
              <span className="text-[0.75rem] font-semibold text-[#5a6458]">{copy.amount}</span>
              <input
                type="number"
                min={0}
                step={item.unit === 'szt' ? 0.5 : 1}
                value={item.amount || ''}
                onChange={(e) => onAmountChange(Number(e.target.value) || 0, item.unit)}
                className="landing-form-input w-20 rounded-[10px] px-2 py-1.5 text-[0.85rem]"
                aria-label={copy.amount}
              />
              <span className="text-[0.75rem] text-[#5a6458]">{unitLabel}</span>
            </label>
          )}
          <dl className="flex flex-wrap gap-x-3 gap-y-1 text-[0.78rem] text-[#4a4e4a]">
            <div>
              <dt className="inline">{copy.protein} </dt>
              <dd className="inline font-semibold text-[#2f312f]">{formatMacro(macros.protein)} g</dd>
            </div>
            <div>
              <dt className="inline">{copy.carbs} </dt>
              <dd className="inline font-semibold text-[#2f312f]">{formatMacro(macros.carbs)} g</dd>
            </div>
            <div>
              <dt className="inline">{copy.fat} </dt>
              <dd className="inline font-semibold text-[#2f312f]">{formatMacro(macros.fat)} g</dd>
            </div>
            <div>
              <dt className="inline">{copy.sugar} </dt>
              <dd className="inline font-semibold text-[#2f312f]">{formatMacro(macros.sugar)} g</dd>
            </div>
            <div>
              <dt className="inline">{copy.fiber} </dt>
              <dd className="inline font-semibold text-[#2f312f]">{formatMacro(macros.fiber)} g</dd>
            </div>
          </dl>
          <div className="mt-3">
            <MicroDetails
              copy={copy}
              micros={micros}
              caption={`${copy.microsTitle} · ${formatMacro(macros.grams, 0)} g`}
            />
          </div>
        </div>
      ) : null}
    </article>
  );
}
