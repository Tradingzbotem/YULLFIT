'use client';

import { useEffect, useRef, useState } from 'react';
import { shiftDate, todayLocal } from '@/lib/calendar';
import { gramsFromAmount } from '@/lib/foods/catalog';
import {
  dayMicrosFromMeals,
  dayTotalsFromMeals,
  isDiaryEditable,
  isFutureDiaryDate,
  isPastDiaryDate,
  normalizeDiaryMeals,
} from '@/lib/foods/diary';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import { recipeToLoggedItem, type Recipe } from '@/lib/foods/recipes';
import {
  emptyDiaryMeals,
  type DiaryMeals,
  type FoodProduct,
  type FoodUnit,
  type LoggedFoodItem,
  type MealSlotId,
} from '@/lib/foods/types';
import AddProductPanel from './AddProductPanel';
import DayView from './DayView';
import FoodTableView from './FoodTableView';
import HistoryView, { type HistoryRange } from './HistoryView';
import NutritionTabs, { type NutritionModuleTab } from './NutritionTabs';
import QuickRecipesView from './QuickRecipesView';
import { defaultAmount, productUnits } from './ProductPortionPicker';
import type { NutritionGoals } from './DaySummary';
import { DEFAULT_NUTRITION_GOALS } from '@/lib/foods/nutrition-goals';

type Copy = LandingCopy['panel']['calorieTable'];

export const TEMP_NUTRITION_GOALS: NutritionGoals = DEFAULT_NUTRITION_GOALS;

export default function NutritionDiary({ copy, lang }: { copy: Copy; lang: LandingLang }) {
  const [tab, setTab] = useState<NutritionModuleTab>('day');
  const [historyRange, setHistoryRange] = useState<HistoryRange>('day');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [addContext, setAddContext] = useState<MealSlotId | null>(null);
  const [selected, setSelected] = useState<FoodProduct | null>(null);
  const [unit, setUnit] = useState<FoodUnit>('g');
  const [amount, setAmount] = useState(100);
  const [targetSlot, setTargetSlot] = useState<MealSlotId>('breakfast');
  const [date, setDate] = useState(todayLocal);
  const [meals, setMeals] = useState<DiaryMeals>(emptyDiaryMeals);
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [historyTick, setHistoryTick] = useState(0);
  const dateRef = useRef(date);
  const loadGen = useRef(0);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingSave = useRef<{ date: string; meals: DiaryMeals } | null>(null);
  const returnToDay = useRef(false);

  dateRef.current = date;
  const portionGrams = selected ? gramsFromAmount(selected, amount, unit) : 0;
  const dayTotals = dayTotalsFromMeals(meals);
  const dayMicros = dayMicrosFromMeals(meals);
  const canEdit = isDiaryEditable(date);
  const lockMessage = isPastDiaryDate(date)
    ? copy.dayClosed
    : isFutureDiaryDate(date)
      ? copy.dayFuture
      : undefined;

  useEffect(() => {
    const gen = ++loadGen.current;
    setLoadState('loading');
    fetch(`/api/foods?date=${date}`)
      .then((res) => res.json())
      .then((data) => {
        if (gen !== loadGen.current) return;
        setMeals(normalizeDiaryMeals(data.day?.meals));
        setLoadState('ready');
        setSaveState('idle');
      })
      .catch(() => {
        if (gen !== loadGen.current) return;
        setMeals(emptyDiaryMeals());
        setLoadState('error');
      });
  }, [date]);

  useEffect(() => {
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, []);

  function selectProduct(product: FoodProduct) {
    const nextUnit = product.defaultUnit && productUnits(product).includes(product.defaultUnit)
      ? product.defaultUnit
      : 'g';
    setSelected(product);
    setUnit(nextUnit);
    setAmount(defaultAmount(product, nextUnit));
    setPickerOpen(true);
  }

  function flushSave() {
    if (saveTimer.current) {
      clearTimeout(saveTimer.current);
      saveTimer.current = null;
    }
    const pending = pendingSave.current;
    pendingSave.current = null;
    if (pending) void persist(pending.date, pending.meals);
  }

  function changeDate(next: string) {
    if (next === date) return;
    flushSave();
    setDate(next);
    setPickerOpen(false);
    setSelected(null);
  }

  function commitMeals(next: DiaryMeals, immediate = true) {
    if (!isDiaryEditable(date)) return;
    setMeals(next);
    pendingSave.current = { date, meals: next };
    if (saveTimer.current) clearTimeout(saveTimer.current);
    if (immediate) {
      flushSave();
      return;
    }
    saveTimer.current = setTimeout(() => {
      flushSave();
    }, 400);
  }

  async function persist(forDate: string, nextMeals: DiaryMeals) {
    if (!isDiaryEditable(forDate)) return;
    setSaveState('saving');
    try {
      const res = await fetch('/api/foods', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: forDate, meals: nextMeals }),
      });
      if (!res.ok) throw new Error('save failed');
      if (dateRef.current !== forDate) return;
      setSaveState('saved');
      setHistoryTick((value) => value + 1);
    } catch {
      if (dateRef.current !== forDate) return;
      setSaveState('error');
    }
  }

  function addToMeal() {
    if (!selected || portionGrams <= 0 || !isDiaryEditable(date)) return;
    const item: LoggedFoodItem = {
      key: `${targetSlot}-${selected.id}-${Date.now()}`,
      product: selected,
      amount,
      unit,
    };
    commitMeals({
      ...meals,
      [targetSlot]: [...meals[targetSlot], item],
    });
    setPickerOpen(false);
    setSelected(null);
    if (returnToDay.current) {
      returnToDay.current = false;
      setAddContext(null);
      setTab('day');
    }
  }

  function updateMealItem(slotId: MealSlotId, key: string, nextAmount: number, nextUnit: FoodUnit) {
    commitMeals({
      ...meals,
      [slotId]: meals[slotId].map((item) => (item.key === key ? { ...item, amount: nextAmount, unit: nextUnit } : item)),
    }, false);
  }

  function removeMealItem(slotId: MealSlotId, key: string) {
    commitMeals({
      ...meals,
      [slotId]: meals[slotId].filter((item) => item.key !== key),
    });
  }

  function startAddToMeal(slotId: MealSlotId) {
    if (!canEdit) return;
    setTargetSlot(slotId);
    setAddContext(slotId);
    returnToDay.current = true;
    setTab('products');
  }

  function changeTab(next: NutritionModuleTab) {
    setTab(next);
    if (next !== 'products') {
      setAddContext(null);
      returnToDay.current = false;
    }
    if (next !== 'history') {
      setPickerOpen(false);
    }
  }

  async function addRecipeToDiary(recipe: Recipe, targetDate: string, slot: MealSlotId, servings: number) {
    if (!isDiaryEditable(targetDate) || servings <= 0) return false;
    const item = recipeToLoggedItem(recipe, servings);

    if (targetDate === date) {
      commitMeals({
        ...meals,
        [slot]: [...meals[slot], item],
      });
      return true;
    }

    try {
      setSaveState('saving');
      const res = await fetch(`/api/foods?date=${targetDate}`);
      const data = await res.json();
      const targetMeals = normalizeDiaryMeals(data.day?.meals);
      const next = {
        ...targetMeals,
        [slot]: [...targetMeals[slot], item],
      };
      const saveRes = await fetch('/api/foods', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: targetDate, meals: next }),
      });
      if (!saveRes.ok) throw new Error('save failed');
      setSaveState('saved');
      setHistoryTick((value) => value + 1);
      return true;
    } catch {
      setSaveState('error');
      return false;
    }
  }

  const dayHandlers = {
    onPrev: () => changeDate(shiftDate(date, -1)),
    onNext: () => changeDate(shiftDate(date, 1)),
    onToday: () => changeDate(todayLocal()),
    onDateChange: changeDate,
    onAddProduct: canEdit ? startAddToMeal : undefined,
    onAmountChange: updateMealItem,
    onRemove: removeMealItem,
  };

  return (
    <div className="flex flex-col gap-6">
      <NutritionTabs copy={copy} tab={tab} onChange={changeTab} />

      {tab === 'day' ? (
        <DayView
          copy={copy}
          lang={lang}
          date={date}
          meals={meals}
          totals={dayTotals}
          micros={dayMicros}
          goals={TEMP_NUTRITION_GOALS}
          loadState={loadState}
          saveState={saveState}
          readOnly={!canEdit}
          lockMessage={lockMessage}
          {...dayHandlers}
        />
      ) : null}

      {tab === 'products' ? (
        <FoodTableView
          copy={copy}
          lang={lang}
          selectedId={selected?.id}
          addContext={addContext}
          canAdd={canEdit}
          onSelect={selectProduct}
          onGoToday={() => changeDate(todayLocal())}
        />
      ) : null}

      {tab === 'recipes' ? (
        <QuickRecipesView
          copy={copy}
          lang={lang}
          saveState={saveState}
          onAddRecipe={addRecipeToDiary}
        />
      ) : null}

      {tab === 'history' ? (
        <HistoryView
          copy={copy}
          lang={lang}
          date={date}
          meals={meals}
          totals={dayTotals}
          micros={dayMicros}
          goals={TEMP_NUTRITION_GOALS}
          loadState={loadState}
          saveState={saveState}
          readOnly={!canEdit}
          lockMessage={lockMessage}
          refreshKey={historyTick}
          range={historyRange}
          onRangeChange={setHistoryRange}
          onSelectDate={changeDate}
          onAddProduct={canEdit ? startAddToMeal : undefined}
          onAmountChange={updateMealItem}
          onRemove={removeMealItem}
        />
      ) : null}

      {pickerOpen && selected ? (
        <AddProductPanel
          copy={copy}
          lang={lang}
          product={selected}
          amount={amount}
          unit={unit}
          targetSlot={targetSlot}
          date={date}
          canAdd={canEdit}
          onAmountChange={setAmount}
          onUnitChange={setUnit}
          onTargetSlotChange={setTargetSlot}
          onAdd={addToMeal}
          onClose={() => {
            setPickerOpen(false);
            setSelected(null);
          }}
        />
      ) : null}
    </div>
  );
}
