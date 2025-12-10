"use client";

import { useMemo, useState } from "react";
import productsData from "@/data/products.json";

// Typ produktu bazowego (na 100 g)
export type Product = {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  sugar: number;
  // opcjonalne metadane jednostek
  defaultUnit?: "g" | "ml" | "szt";
  gramsPerPiece?: number; // dla sztuk (np. jajko ~56 g)
  density?: number; // g/ml dla płynów (np. oliwa ~0.91)
};

type ProductSearchProps = {
  onAdd: (product: Product, quantity: number) => void;
  disabled?: boolean;
};

export default function ProductSearch({ onAdd, disabled }: ProductSearchProps) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState<number>(100);
  const [calories, setCalories] = useState<number>(0);
  const [protein, setProtein] = useState<number>(0);
  const [carbs, setCarbs] = useState<number>(0);
  const [fat, setFat] = useState<number>(0);
  const [sugar, setSugar] = useState<number>(0);
  const [open, setOpen] = useState(false);
  const [unit, setUnit] = useState<"g" | "ml" | "szt">("g");
  const [pieceWeight, setPieceWeight] = useState<number>(100);
  const [density, setDensity] = useState<number | undefined>(undefined);

  // Prosta lista podpowiedzi (fuzzy includes, case-insensitive)
  const suggestions = useMemo(() => {
    const q = name.trim().toLowerCase();
    if (!q) return [] as Product[];
    return (productsData as Product[])
      .filter((p) => p.name.toLowerCase().includes(q))
      .slice(0, 8);
  }, [name]);

  function fillFromProduct(p: Product) {
    // Uzupełnij pola na podstawie produktu (wartości na 100 g)
    setName(p.name);
    setCalories(p.calories);
    setProtein(p.protein);
    setCarbs(p.carbs);
    setFat(p.fat);
    setSugar(p.sugar);
    setUnit(p.defaultUnit ?? "g");
    if (typeof p.gramsPerPiece === "number") setPieceWeight(p.gramsPerPiece);
    setDensity(p.density);
  }

  function handleAdd() {
    const cleanName = name.trim();
    if (!cleanName || quantity <= 0) return;
    const product: Product = {
      name: cleanName,
      calories: Number(calories) || 0,
      protein: Number(protein) || 0,
      carbs: Number(carbs) || 0,
      fat: Number(fat) || 0,
      sugar: Number(sugar) || 0,
      defaultUnit: unit,
      gramsPerPiece: unit === "szt" ? Number(pieceWeight) || undefined : undefined,
      density,
    };
    let quantityInGrams = quantity;
    if (unit === "szt") {
      const w = Number(pieceWeight) || 0;
      quantityInGrams = quantity * w;
    } else if (unit === "ml") {
      const d = typeof density === "number" && density > 0 ? density : 1;
      quantityInGrams = quantity * d;
    }
    onAdd(product, quantityInGrams);
    // Reset tylko ilości (użytkownik często dodaje ten sam produkt wielokrotnie)
    setQuantity(unit === "szt" ? 1 : 100);
  }

  return (
    <div className="relative">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-8">
        <div className="sm:col-span-3">
          <label htmlFor="product-name" className="mb-1 block text-xs text-white/60">Nazwa produktu</label>
          <div className="relative">
            <input
              id="product-name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setOpen(true);
              }}
              onFocus={() => setOpen(true)}
              placeholder="Wpisz nazwę produktu..."
              className="w-full h-10 rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
            />
            {open && suggestions.length > 0 && (
              <ul className="absolute z-20 mt-1 max-h-56 w-full overflow-auto rounded-xl border border-white/10 bg-zinc-900/95 p-1 shadow-xl backdrop-blur-md">
                {suggestions.map((s, idx) => (
                  <li
                    key={`${s.name}-${idx}`}
                    className="cursor-pointer rounded-lg px-2 py-1 text-sm text-white/90 hover:bg-white/10"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      fillFromProduct(s);
                      setOpen(false);
                    }}
                  >
                    {s.name}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="sm:col-span-8">
          <p className="text-xs text-white/40">np. 100g ryżu, 2 jajka...</p>
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="product-unit" className="mb-1 block text-xs text-white/60">Jednostka</label>
          <select
            id="product-unit"
            value={unit}
            onChange={(e) => {
              const u = e.target.value as "g" | "ml" | "szt";
              setUnit(u);
              if (u === "szt") setQuantity(1); else setQuantity(100);
            }}
            className="w-full h-10 rounded-xl border border-white/10 bg-white/10 p-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
          >
            <option value="g">g</option>
            <option value="ml">ml</option>
            <option value="szt">szt</option>
          </select>
        </div>
        <div className="sm:col-span-1">
          <label htmlFor="product-quantity" className="mb-1 block text-xs text-white/60">Ilość ({unit})</label>
          <input
            type="number"
            min={0}
            id="product-quantity"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            placeholder={`Ilość (${unit})`}
            className="w-full h-10 rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
          />
        </div>
        {unit === "szt" && (
          <div>
            <label htmlFor="product-piece-weight" className="mb-1 block text-xs text-white/60">Waga 1 szt (g)</label>
            <input
              id="product-piece-weight"
              type="number"
              min={0}
              value={pieceWeight}
              onChange={(e) => setPieceWeight(Number(e.target.value))}
              placeholder="np. jajko ~56 g"
              className="w-full h-10 rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
            />
          </div>
        )}

        <div>
          <label htmlFor="product-kcal" className="mb-1 block text-xs text-white/60">kcal / 100g</label>
          <input
            id="product-kcal"
            type="number"
            value={calories}
            onChange={(e) => setCalories(Number(e.target.value))}
            placeholder="kcal / 100g"
            className="w-full h-10 rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
          />
        </div>
        <div>
          <label htmlFor="product-protein" className="mb-1 block text-xs text-white/60">B / 100g</label>
          <input
            id="product-protein"
            type="number"
            value={protein}
            onChange={(e) => setProtein(Number(e.target.value))}
            placeholder="Białko / 100g"
            className="w-full h-10 rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
          />
        </div>
        <div>
          <label htmlFor="product-carbs" className="mb-1 block text-xs text-white/60">W / 100g</label>
          <input
            id="product-carbs"
            type="number"
            value={carbs}
            onChange={(e) => setCarbs(Number(e.target.value))}
            placeholder="Węgle / 100g"
            className="w-full h-10 rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
          />
        </div>
        <div>
          <label htmlFor="product-fat" className="mb-1 block text-xs text-white/60">T / 100g</label>
          <input
            id="product-fat"
            type="number"
            value={fat}
            onChange={(e) => setFat(Number(e.target.value))}
            placeholder="Tłuszcz / 100g"
            className="w-full h-10 rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
          />
        </div>
        <div>
          <label htmlFor="product-sugar" className="mb-1 block text-xs text-white/60 whitespace-nowrap truncate">Cukry / 100g</label>
          <input
            id="product-sugar"
            type="number"
            value={sugar}
            onChange={(e) => setSugar(Number(e.target.value))}
            placeholder="Cukry / 100g"
            className="w-full h-10 rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
          />
        </div>

        <div className="sm:col-span-8">
          <button
            type="button"
            onClick={handleAdd}
            disabled={disabled}
            className={`w-full rounded-xl px-4 py-2 text-white transition-colors ${disabled ? 'bg-white/20 cursor-not-allowed' : 'bg-purple-600 hover:bg-purple-700'}`}
          >
            Dodaj
          </button>
        </div>
      </div>
    </div>
  );
}


