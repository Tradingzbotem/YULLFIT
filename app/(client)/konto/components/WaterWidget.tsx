"use client";
import React from 'react';
import MetricCard from './MetricCard';
import { useProfileStore } from '@/lib/yullfit/store';

export default function WaterWidget() {
  const selectedDate = useProfileStore((s) => s.selectedDate);
  const addWater = useProfileStore((s) => s.addWater);
  const water = useProfileStore((s) => s.waterFor(selectedDate));
  const target = useProfileStore((s) => s.profile?.goals.waterTarget.ml ?? 2200);

  // Sync from server for selected day so page edits reflect in dashboard
  React.useEffect(() => {
    let alive = true;
    const run = async () => {
      try {
        const res = await fetch(`/api/water?from=${selectedDate}&to=${selectedDate}`);
        const data = await res.json().catch(() => ({}));
        const rows = (data?.rows ?? []) as Array<{ id: string; date: string; payload?: { ml?: number } }>;
        if (!alive) return;
        if (Array.isArray(rows)) {
          const total = rows.reduce((s, r) => s + Number(r.payload?.ml ?? 0), 0);
          const set = useProfileStore.getState();
          const existing = set.profile?.history[selectedDate];
          const nextWater = total;
          set.upsertDay({ ...existing, date: selectedDate, waterMl: nextWater } as any);
        }
      } catch { }
    };
    run();
    return () => { alive = false; };
  }, [selectedDate]);

  const onAdd = async (ml: number) => {
    try {
      addWater(selectedDate, ml); // optimistic update in local store
      // Also persist server-side so overview/week updates
      // Persist via API using local calendar date
      const now = new Date();
      const tzOffset = now.getTimezoneOffset();
      const isoLocal = new Date(now.getTime() - tzOffset * 60_000).toISOString().slice(0, 10);
      await fetch('/api/water', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ date: isoLocal, ml }) });
      // Fire toast
      try {
        const ev = new CustomEvent('toast', { detail: { message: `Dodano +${ml} ml` } });
        window.dispatchEvent(ev);
      } catch { }
    } catch {
      // ignore - optimistic UI will still reflect
    }
  };

  const denom = target > 0 ? target : 2200;
  return (
    <MetricCard title="Woda" value={`${water} / ${denom} ml`} sub="Nawodnienie" progress={Math.min(1, water / denom)}>
      <div className="mt-2 flex gap-2">
        {[250, 500].map((ml) => (
          <button
            key={ml}
            onClick={() => onAdd(ml)}
            className="rounded-xl bg-gradient-to-br from-fuchsia-600 to-violet-600 px-3 py-2 text-sm text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
          >
            +{ml} ml
          </button>
        ))}
      </div>
    </MetricCard>
  );
}


