"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import ProductSearch, { type Product } from "./ProductSearch";
import MealList, { type MealItem } from "./MealList";
import MacrosWidget from "../../components/MacrosWidget";
import { saveFoodEntry } from "@/app/(client)/konto/actions/nutrition";
import { useProfileStore } from "@/lib/yullfit/store";
import { ensureDayShape } from "@/lib/yullfit/utils";

const STORAGE_PREFIX = "yullfit_nutrition_day_v1";

// Główna sekcja łącząca wyszukiwanie, listę i podsumowanie
export default function MealsSection() {
  const [items, setItems] = useState<MealItem[]>([]);
  const selectedDate = useProfileStore((s) => s.selectedDate);
  const sessionEmail = useProfileStore((s) => s.sessionEmail || 'guest');
  const [isPending, startTransition] = useTransition();
  const [loaded, setLoaded] = useState(false);
  const storageKey = `${STORAGE_PREFIX}:${sessionEmail}:${selectedDate}`;

  // Odczyt z localStorage przy starcie i przy zmianie dnia/użytkownika
  useEffect(() => {
    try {
      // migracja: jeśli istnieje legacy klucz bez namespacingu — ignorujemy na nowych sesjach
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as MealItem[];
        setItems(parsed);
      } else {
        setItems([]);
      }
    } catch { setItems([]); }
    setLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  // Zapis do localStorage po zmianie listy
  useEffect(() => {
    if (!loaded) return; // avoid overwriting storage with initial empty state
    try {
      localStorage.setItem(storageKey, JSON.stringify(items));
    } catch { }
  }, [items, loaded, storageKey]);

  function addProduct(product: Product, quantity: number) {
    const factor = quantity / 100;
    const totalCalories = product.calories * factor;
    const newItem: MealItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: product.name,
      calories: product.calories,
      protein: product.protein,
      carbs: product.carbs,
      fat: product.fat,
      sugar: product.sugar,
      quantity,
      totalCalories,
    };
    setItems((prev) => [newItem, ...prev]);

    // Natychmiastowa aktualizacja profilu (Makra) po stronie klienta
    try {
      const store = useProfileStore.getState();
      store.addMeal(selectedDate, {
        time: new Date().toISOString(),
        name: product.name,
        kcal: Math.round(totalCalories),
        protein: product.protein * factor,
        carbs: product.carbs * factor,
        fat: product.fat * factor,
      } as any);
    } catch { }

    // Persist single item to server so Dashboard reflects totals
    startTransition(async () => {
      try {
        const form = new FormData();
        form.set("date", selectedDate);
        form.set("name", product.name);
        form.set("kcal", String(product.calories * factor));
        form.set("protein", String(product.protein * factor));
        form.set("carbs", String(product.carbs * factor));
        form.set("fat", String(product.fat * factor));
        form.set("sugars", String(product.sugar * factor));
        await saveFoodEntry(undefined as unknown as never, form);
        // Bump local profile timestamp to trigger Dashboard refresh effect
        const store = useProfileStore.getState();
        const base = ensureDayShape(selectedDate, store.profile?.history[selectedDate]);
        store.upsertDay(base);
      } catch { }
    });
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((it) => it.id !== id));
  }

  const content = useMemo(() => (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <section className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
        <h2 className="mb-2 text-sm font-semibold">Dodaj pozycję</h2>
        <ProductSearch onAdd={addProduct} />
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
        <MacrosWidget />
      </section>

      <section className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
        <h2 className="mb-2 text-sm font-semibold">Dzisiejsze pozycje</h2>
        <MealList items={items} onRemove={removeItem} />
      </section>
    </div>
  ), [items]);

  return content;
}


