"use client";

import { type Product } from "./ProductSearch";

export type MealItem = Product & {
  id: string;
  quantity: number; // w gramach
  totalCalories: number; // wyliczone
};

type MealListProps = {
  items: MealItem[];
  onRemove: (id: string) => void;
};

// Prosta lista dzisiejszych pozycji z możliwością usuwania
export default function MealList({ items, onRemove }: MealListProps) {
  return (
    <ul className="space-y-2 text-white/80">
      {items.map((it) => {
        const factor = it.quantity / 100;
        const protein = it.protein * factor;
        const carbs = it.carbs * factor;
        const fat = it.fat * factor;
        const sugar = it.sugar * factor;
        return (
          <li key={it.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-zinc-800/60 p-3 shadow-sm backdrop-blur-md">
            <div className="min-w-0 flex-1 pr-3">
              <div className="truncate font-medium text-white">{it.name}</div>
              <div className="mt-1 text-xs text-white/60">
                {it.quantity} g • {Math.round(protein)}g B • {Math.round(carbs)}g W • {Math.round(fat)}g T • {Math.round(sugar)}g cukry • {Math.round(it.totalCalories)} kcal
              </div>
            </div>
            <button
              onClick={() => onRemove(it.id)}
              className="rounded-md border border-white/10 bg-white/10 px-2 py-1 text-xs hover:bg-white/15"
              aria-label="Usuń pozycję"
              title="Usuń"
            >
              ❌
            </button>
          </li>
        );
      })}
      {items.length === 0 && (
        <li className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center text-sm text-white/50">
          Brak pozycji na dziś. Dodaj coś z formularza powyżej.
        </li>
      )}
    </ul>
  );
}


