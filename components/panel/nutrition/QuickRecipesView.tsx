'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ChefHat, UtensilsCrossed } from 'lucide-react';
import { isDiaryEditable, isFutureDiaryDate, isPastDiaryDate } from '@/lib/foods/diary';
import { getRecipesCopy } from '@/lib/foods/recipes-copy';
import {
  RECIPE_FILTERS,
  RECIPE_MEAL_SLOTS,
  RECIPE_SERVING_OPTIONS,
  recipesByFilter,
  type Recipe,
  type RecipeFilter,
} from '@/lib/foods/recipes';
import { shiftDate, todayLocal } from '@/lib/calendar';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import type { MealSlotId } from '@/lib/foods/types';
import { formatDiaryDateShort } from './date-format';
import RecipeCard from './RecipeCard';
import RecipeDetailsModal from './RecipeDetailsModal';

type Copy = LandingCopy['panel']['calorieTable'];

export default function QuickRecipesView({
  copy,
  lang,
  saveState,
  onAddRecipe,
}: {
  copy: Copy;
  lang: LandingLang;
  saveState: 'idle' | 'saving' | 'saved' | 'error';
  onAddRecipe: (recipe: Recipe, date: string, slot: MealSlotId, servings: number) => boolean | Promise<boolean>;
}) {
  const recipesCopy = getRecipesCopy(lang);
  const today = todayLocal();
  const [filter, setFilter] = useState<RecipeFilter>('all');
  const [targetDate, setTargetDate] = useState(today);
  const [targetSlot, setTargetSlot] = useState<MealSlotId>('lunch');
  const [servings, setServings] = useState(1);
  const [details, setDetails] = useState<Recipe | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set());
  const [addedIds, setAddedIds] = useState<Set<string>>(() => new Set());
  const addedTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  useEffect(() => {
    const timers = addedTimers.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  function markAdded(id: string) {
    setAddedIds((current) => {
      const next = new Set(current);
      next.add(id);
      return next;
    });
    const previous = addedTimers.current.get(id);
    if (previous) clearTimeout(previous);
    const timer = setTimeout(() => {
      setAddedIds((current) => {
        const next = new Set(current);
        next.delete(id);
        return next;
      });
      addedTimers.current.delete(id);
    }, 2000);
    addedTimers.current.set(id, timer);
  }

  async function handleAdd(recipe: Recipe) {
    if (!canAdd) return;
    const ok = await onAddRecipe(recipe, targetDate, targetSlot, servings);
    window.dispatchEvent(
      new CustomEvent('toast', {
        detail: { message: ok ? recipesCopy.addedToDiary : copy.saveError },
      }),
    );
    if (ok) markAdded(recipe.id);
  }

  const dateOptions = useMemo(
    () => Array.from({ length: 7 }, (_, index) => shiftDate(today, index - 1)),
    [today],
  );
  const recipes = recipesByFilter(filter);
  const canAdd = isDiaryEditable(targetDate);
  const lockMessage = isPastDiaryDate(targetDate)
    ? copy.dayClosed
    : isFutureDiaryDate(targetDate)
      ? copy.dayFuture
      : undefined;

  function toggleFavorite(id: string) {
    setFavorites((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex items-start gap-2.5">
            <ChefHat className="mt-0.5 h-5 w-5 shrink-0 text-[#2f312f]" strokeWidth={1.7} aria-hidden />
            <div>
              <h3 className="text-[1.15rem] font-semibold tracking-tight text-[#2f312f]">{recipesCopy.title}</h3>
              <p className="mt-1 max-w-[36rem] text-[0.85rem] leading-relaxed text-[#5a6458]">{recipesCopy.hint}</p>
            </div>
          </div>
        </div>

        <div className="w-full shrink-0 rounded-[16px] border border-[rgba(55,58,54,0.12)] bg-white/55 px-3 py-2.5 lg:w-auto">
          <p className="mb-2 inline-flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">
            <UtensilsCrossed className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden />
            {recipesCopy.addTo}
          </p>
          <div className="flex flex-wrap gap-1.5">
            <select
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="landing-form-input min-w-[7.5rem] flex-1 rounded-full px-3 py-1.5 text-[0.78rem] font-semibold lg:flex-none"
              aria-label={copy.addDate}
            >
              {dateOptions.map((date) => (
                <option key={date} value={date}>
                  {date === today ? recipesCopy.today : formatDiaryDateShort(date, lang)}
                </option>
              ))}
            </select>
            <select
              value={targetSlot}
              onChange={(e) => setTargetSlot(e.target.value as MealSlotId)}
              className="landing-form-input min-w-[7rem] flex-1 rounded-full px-3 py-1.5 text-[0.78rem] font-semibold lg:flex-none"
              aria-label={copy.addTo}
            >
              {RECIPE_MEAL_SLOTS.map((slotId) => (
                <option key={slotId} value={slotId}>
                  {copy.meals[slotId]}
                </option>
              ))}
            </select>
            <select
              value={servings}
              onChange={(e) => setServings(Number(e.target.value) || 1)}
              className="landing-form-input min-w-[6.5rem] flex-1 rounded-full px-3 py-1.5 text-[0.78rem] font-semibold lg:flex-none"
              aria-label={recipesCopy.servings}
            >
              {RECIPE_SERVING_OPTIONS.map((count) => (
                <option key={count} value={count}>
                  {recipesCopy.serving(count)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {lockMessage ? (
        <p className="rounded-[14px] border border-[rgba(55,58,54,0.12)] bg-[rgba(63,66,62,0.06)] px-3.5 py-2.5 text-[0.85rem] font-medium text-[#4a4e4a]">
          {lockMessage}
        </p>
      ) : null}

      {saveState === 'saved' || saveState === 'saving' || saveState === 'error' ? (
        <p className="text-[0.78rem] text-[#5a6458]">
          {saveState === 'saving' ? copy.savingDiary : saveState === 'saved' ? copy.savedDiary : copy.saveError}
        </p>
      ) : null}

      <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
        {RECIPE_FILTERS.map((item) => {
          const active = filter === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[0.78rem] font-semibold ${
                active
                  ? 'border-[rgba(63,66,62,0.9)] bg-[rgba(63,66,62,0.92)] text-white'
                  : 'border-[rgba(55,58,54,0.16)] bg-white/70 text-[#2f312f]'
              }`}
            >
              {recipesCopy.filterLabel[item]}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            copy={copy}
            lang={lang}
            canAdd={canAdd}
            justAdded={addedIds.has(recipe.id)}
            favorited={favorites.has(recipe.id)}
            onAdd={() => void handleAdd(recipe)}
            onDetails={() => setDetails(recipe)}
            onToggleFavorite={() => toggleFavorite(recipe.id)}
          />
        ))}
      </div>

      {details ? (
        <RecipeDetailsModal recipe={details} copy={copy} lang={lang} onClose={() => setDetails(null)} />
      ) : null}
    </div>
  );
}
