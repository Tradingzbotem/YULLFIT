'use client';

import { Check, Clock, Flame, Heart, Leaf, Plus } from 'lucide-react';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import { getRecipesCopy } from '@/lib/foods/recipes-copy';
import { recipeMicroLabels, type Recipe } from '@/lib/foods/recipes';
import RecipeImage from './RecipeImage';

type Copy = LandingCopy['panel']['calorieTable'];

export default function RecipeCard({
  recipe,
  copy,
  lang,
  canAdd,
  justAdded,
  favorited,
  onAdd,
  onDetails,
  onToggleFavorite,
}: {
  recipe: Recipe;
  copy: Copy;
  lang: LandingLang;
  canAdd: boolean;
  justAdded?: boolean;
  favorited: boolean;
  onAdd: () => void;
  onDetails: () => void;
  onToggleFavorite: () => void;
}) {
  const recipesCopy = getRecipesCopy(lang);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[rgba(55,58,54,0.10)] bg-white shadow-[0_1px_10px_rgba(47,49,47,0.05)]">
      <div className="relative">
        <RecipeImage
          src={recipe.image}
          alt={recipe.name}
          className="aspect-[16/10] w-full object-cover"
        />
        <button
          type="button"
          onClick={onToggleFavorite}
          className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#2f312f] shadow-sm"
          aria-label={favorited ? recipesCopy.unfavorite : recipesCopy.favorite}
        >
          <Heart
            className="h-4 w-4"
            strokeWidth={1.8}
            fill={favorited ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-3">
        <h4 className="text-[0.95rem] font-semibold leading-snug tracking-tight text-[#2f312f]">
          {recipe.name}
        </h4>
        <p className="mt-1 line-clamp-2 text-[0.78rem] leading-relaxed text-[#5a6458]">
          {recipe.description}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.75rem] font-medium text-[#4a4e4a]">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-[#5a6458]" strokeWidth={1.7} aria-hidden />
            {recipe.prepTimeMinutes} min
          </span>
          <span className="inline-flex items-center gap-1">
            <Flame className="h-3.5 w-3.5 text-[#5a6458]" strokeWidth={1.7} aria-hidden />
            {recipe.calories} kcal
          </span>
        </div>

        <p className="mt-1.5 text-[0.75rem] text-[#4a4e4a]">
          {copy.proteinShort} {recipe.protein} g
          {' | '}
          {copy.carbsShort} {recipe.carbs} g
          {' | '}
          {copy.fatShort} {recipe.fat} g
        </p>

        <p className="mt-1.5 inline-flex items-start gap-1 text-[0.72rem] leading-relaxed text-[#5a6458]">
          <Leaf className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6a7a62]" strokeWidth={1.7} aria-hidden />
          <span>
            {recipesCopy.micros} {recipeMicroLabels(recipe)}
          </span>
        </p>

        <div className="mt-auto flex gap-2 pt-3.5">
          <button
            type="button"
            onClick={onAdd}
            disabled={!canAdd}
            className={`inline-flex min-h-10 flex-1 items-center justify-center gap-1 rounded-full border px-2.5 py-2 text-[0.72rem] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 ${
              justAdded
                ? 'border-[rgba(74,110,72,0.9)] bg-[rgba(74,110,72,0.92)]'
                : 'border-[rgba(63,66,62,0.9)] bg-[rgba(63,66,62,0.92)]'
            }`}
          >
            {justAdded ? (
              <Check className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden />
            ) : (
              <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
            )}
            {justAdded ? recipesCopy.added : recipesCopy.addToDiary}
          </button>
          <button
            type="button"
            onClick={onDetails}
            className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-full border border-[rgba(55,58,54,0.16)] bg-[rgba(63,66,62,0.06)] px-3 py-2 text-[0.72rem] font-semibold text-[#2f312f]"
          >
            {recipesCopy.details}
          </button>
        </div>
      </div>
    </article>
  );
}
