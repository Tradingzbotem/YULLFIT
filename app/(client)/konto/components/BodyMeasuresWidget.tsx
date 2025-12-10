"use client";
import React, { useEffect, useMemo, useState } from 'react';
import MetricCard from './MetricCard';
import { useProfileStore } from '@/lib/yullfit/store';

export default function BodyMeasuresWidget() {
  const selectedDate = useProfileStore((s) => s.selectedDate);
  const profile = useProfileStore((s) => s.profile);
  const [lastWeight, setLastWeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    let alive = true;
    fetch('/api/overview')
      .then((r) => r.json())
      .then((data: { lastWeight?: number }) => { if (alive) setLastWeight(typeof data?.lastWeight === 'number' ? data.lastWeight : undefined); })
      .catch(() => { /* noop */ });
    return () => { alive = false; };
  }, []);

  const weight = profile?.history[selectedDate]?.measures?.weightKg;
  const last7Avg = useMemo(() => {
    if (!profile) return 0;
    const dates = Object.keys(profile.history).sort().slice(-7);
    const vals = dates.map((d) => profile.history[d]?.measures?.weightKg).filter((v): v is number => typeof v === 'number');
    if (!vals.length) return 0;
    return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1));
  }, [profile]);

  const displayWeight = lastWeight ?? weight;
  return <MetricCard title="Waga" value={`${displayWeight ?? '—'} kg`} sub={`7d śr.: ${last7Avg} kg`} progress={0} />;
}


