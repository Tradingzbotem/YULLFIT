"use client";
import React from 'react';
import MetricCard from './MetricCard';
import { useProfileStore } from '@/lib/yullfit/store';

export default function SleepStressWidget() {
  const selectedDate = useProfileStore((s) => s.selectedDate);
  const entry = useProfileStore((s) => s.profile?.history[selectedDate]);
  const hours = entry?.sleepStress?.sleepHours ?? 0;
  const mood = entry?.sleepStress?.mood ?? 0;

  // Sync sleep from server for selected day so the dashboard shows saved values
  React.useEffect(() => {
    let alive = true;
    const run = async () => {
      try {
        const res = await fetch(`/api/sleep?from=${selectedDate}&to=${selectedDate}`);
        const data = await res.json().catch(() => ({}));
        const rows = (data?.rows ?? []) as Array<{ payload?: { durationMin?: number; rating?: number } }>; // duration in minutes
        if (!alive) return;
        if (rows.length) {
          const totalMin = rows.reduce((s, r) => s + Number(r.payload?.durationMin ?? 0), 0);
          const set = useProfileStore.getState();
          const day = set.profile?.history[selectedDate];
          if (day) {
            const currentMin = Math.round((day.sleepStress?.sleepHours ?? 0) * 60);
            if (currentMin !== totalMin) {
              const next = { ...day, sleepStress: { ...(day.sleepStress || {}), sleepHours: totalMin / 60 } };
              set.upsertDay(next);
            }
          }
        }
      } catch { }
    };
    run();
    return () => {
      alive = false;
    };
  }, [selectedDate]);

  return (
    <MetricCard title="Sen" value={`${hours} h`} sub={`Nastrój: ${mood}/5`} progress={Math.min(1, hours / 8)} />
  );
}


