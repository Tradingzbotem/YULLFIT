"use client";

import { type MealItem } from "./MealList";

type DailySummaryProps = {
  items: MealItem[];
  goalKcal?: number;
};

// Podsumowanie dzienne z paskiem postępu
export default function DailySummary({ items, goalKcal = 2200 }: DailySummaryProps) {
  const totals = items.reduce(
    (acc, it) => {
      const factor = it.quantity / 100;
      acc.calories += it.totalCalories;
      acc.protein += it.protein * factor;
      acc.carbs += it.carbs * factor;
      acc.fat += it.fat * factor;
      acc.sugar += it.sugar * factor;
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0, sugar: 0 }
  );

  const progress = Math.min(1, totals.calories / goalKcal);
  const over = totals.calories > goalKcal;

  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-semibold">Podsumowanie dnia</h2>
        <div className="text-sm text-white/60">Cel: {goalKcal} kcal</div>
      </div>
      <div className="text-sm text-white/70">
        kcal: {Math.round(totals.calories)}
      </div>
      <div className="mt-1 text-xs text-white/60">
        B {Math.round(totals.protein)}g • W {Math.round(totals.carbs)}g (cukry {Math.round(totals.sugar)}g) • T {Math.round(totals.fat)}g
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className={over ? "h-full bg-red-500" : "h-full bg-gradient-to-r from-fuchsia-600 to-violet-600"}
          style={{ width: `${progress * 100}%` }}
        />
      </div>
    </section>
  );
}


