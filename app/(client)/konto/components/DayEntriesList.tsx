'use client';

import React from 'react';

type Entry = { id: string; ml: number };

export default function DayEntriesList({ initial }: { initial: Entry[] }) {
  const [items, setItems] = React.useState<Entry[]>(initial);

  const onDelete = async (id: string) => {
    setItems((arr) => arr.filter((e) => e.id !== id)); // optimistic
    try {
      await fetch(`/api/water?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    } catch {
      // restore on failure
      setItems(initial);
    }
  };

  if (!items.length) return <span className="text-white/40">Brak wpisów</span>;

  return (
    <>
      {items.map((r) => (
        <span key={r.id} className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 py-0.5">
          {r.ml > 0 ? '+' : ''}{r.ml} ml
          <button
            type="button"
            onClick={() => onDelete(r.id)}
            title="Usuń"
            aria-label="Usuń"
            className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded bg-white/10 text-white/70 hover:bg-white/15"
          >
            ×
          </button>
        </span>
      ))}
    </>
  );
}


