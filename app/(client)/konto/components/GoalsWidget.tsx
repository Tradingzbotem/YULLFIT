"use client";
import React from 'react';
import MetricCard from './MetricCard';
import { useProfileStore } from '@/lib/yullfit/store';

export default function GoalsWidget() {
  const goals = useProfileStore((s) => s.profile?.goals);
  if (!goals) return null;
  const t = goals.macroTargets;
  const w = goals.waterTarget.ml;
  return (
    <MetricCard title="Cele" value={`Kcal: ${t.kcal} • Woda: ${w} ml`}>
      <ul className="mt-2 text-sm text-white/70">
        <li>Białko: {t.protein} g</li>
        <li>Węgle: {t.carbs} g</li>
        <li>Tłuszcz: {t.fat} g</li>
      </ul>
    </MetricCard>
  );
}


