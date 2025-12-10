import React from 'react';

export default function LastMeasurementCard({
  date,
  weight,
  waist,
  hips,
  chest, // NEW
}: {
  date?: string;
  weight?: number | null;
  waist?: number | null;
  hips?: number | null;
  chest?: number | null; // NEW
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold">Ostatni pomiar</h2>
        <span className="text-xs text-white/50">{date ?? '—'}</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="rounded-xl bg-white/5 p-4">
          <div className="text-xs text-white/60 mb-1">Waga</div>
          <div className="text-xl font-semibold">{weight ?? '—'}</div>
        </div>
        <div className="rounded-xl bg-white/5 p-4">
          <div className="text-xs text-white/60 mb-1">Pas</div>
          <div className="text-xl font-semibold">{waist ?? '—'}</div>
        </div>
        <div className="rounded-xl bg-white/5 p-4">
          <div className="text-xs text-white/60 mb-1">Biodra</div>
          <div className="text-xl font-semibold">{hips ?? '—'}</div>
        </div>
        <div className="rounded-xl bg-white/5 p-4">
          <div className="text-xs text-white/60 mb-1">Klatka</div>
          <div className="text-xl font-semibold">{chest ?? '—'}</div>
        </div>
      </div>
    </section>
  );
}

