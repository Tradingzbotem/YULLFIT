"use client";
import React, { useMemo } from 'react';
import MetricCard from './MetricCard';
import { useProfileStore } from '@/lib/yullfit/store';

export default function TrainingWidget() {
  const selectedDate = useProfileStore((s) => s.selectedDate);
  const weekMinutes = useProfileStore((s) => s.weekTrainingLoadMinutes(selectedDate));
  const today = useProfileStore((s) => s.profile?.history[selectedDate]);
  const minutesToday = today?.trainings.reduce((a, t) => a + t.durationMin, 0) ?? 0;

  const sub = useMemo(() => `Dziś: ${minutesToday} min • Tydz.: ${weekMinutes} min`, [minutesToday, weekMinutes]);

  return <MetricCard title="Trening" value={`${minutesToday} min`} sub={sub} progress={Math.min(1, minutesToday / 60)} />;
}


