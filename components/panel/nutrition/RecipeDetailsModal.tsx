'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import { getRecipesCopy } from '@/lib/foods/recipes-copy';
import { recipeMicroLabels, type Recipe } from '@/lib/foods/recipes';
import RecipeImage from './RecipeImage';

type Copy = LandingCopy['panel']['calorieTable'];

export default function RecipeDetailsModal({
  recipe,
  copy,
  lang,
  onClose,
}: {
  recipe: Recipe;
  copy: Copy;
  lang: LandingLang;
  onClose: () => void;
}) {
  const recipesCopy = getRecipesCopy(lang);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-3 pb-[calc(5.75rem+env(safe-area-inset-bottom,0px))] sm:items-center md:pb-3">
      <button type="button" className="absolute inset-0 cursor-default" aria-label={recipesCopy.close} onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={recipe.name}
        className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-auto rounded-[22px] border border-[rgba(55,58,54,0.16)] bg-[#d6d6d2] p-4 shadow-xl sm:p-5"
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[1.15rem] font-semibold tracking-tight text-[#2f312f]">{recipe.name}</h3>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(55,58,54,0.16)] bg-white/80 text-[#2f312f]"
            aria-label={recipesCopy.close}
          >
            <X className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>

        <RecipeImage
          src={recipe.image}
          alt={recipe.name}
          className="mt-4 aspect-[16/10] w-full rounded-[16px] object-cover"
        />

        <p className="mt-3 text-[0.85rem] leading-relaxed text-[#4a4e4a]">{recipe.description}</p>

        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-[0.8rem] text-[#4a4e4a] sm:grid-cols-3">
          <div>
            <dt className="text-[#5a6458]">kcal</dt>
            <dd className="font-semibold text-[#2f312f]">{recipe.calories}</dd>
          </div>
          <div>
            <dt className="text-[#5a6458]">{copy.protein}</dt>
            <dd className="font-semibold text-[#2f312f]">{recipe.protein} g</dd>
          </div>
          <div>
            <dt className="text-[#5a6458]">{copy.carbs}</dt>
            <dd className="font-semibold text-[#2f312f]">{recipe.carbs} g</dd>
          </div>
          <div>
            <dt className="text-[#5a6458]">{copy.fat}</dt>
            <dd className="font-semibold text-[#2f312f]">{recipe.fat} g</dd>
          </div>
          <div>
            <dt className="text-[#5a6458]">{recipesCopy.fiber}</dt>
            <dd className="font-semibold text-[#2f312f]">{recipe.fiber} g</dd>
          </div>
          <div>
            <dt className="text-[#5a6458]">{recipesCopy.servings}</dt>
            <dd className="font-semibold text-[#2f312f]">{recipe.servings}</dd>
          </div>
        </dl>

        <p className="mt-3 text-[0.78rem] text-[#5a6458]">
          {recipesCopy.micros} {recipeMicroLabels(recipe)}
        </p>

        <h4 className="mt-5 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#5a6458]">
          {recipesCopy.ingredients}
        </h4>
        <ul className="mt-2 space-y-1.5 text-[0.85rem] text-[#2f312f]">
          {recipe.ingredients.map((item) => (
            <li key={item.name} className="flex justify-between gap-3">
              <span>{item.name}</span>
              <span className="shrink-0 text-[#5a6458]">
                {item.amount} {item.unit}
              </span>
            </li>
          ))}
        </ul>

        <h4 className="mt-5 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#5a6458]">
          {recipesCopy.instructions}
        </h4>
        <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-[0.85rem] leading-relaxed text-[#2f312f]">
          {recipe.instructions.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
