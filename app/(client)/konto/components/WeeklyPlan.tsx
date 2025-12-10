"use client";
import React from 'react';
import MetricCard from './MetricCard';
import { useProfileStore } from '@/lib/yullfit/store';

const days = ['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb'];

export default function WeeklyPlan() {
  const plan = useProfileStore((s) => s.profile?.plan);
  if (!plan) return null;
  return (
    <MetricCard title="Plan tygodnia" value="">
      <div className="mt-2 grid grid-cols-7 gap-2 text-sm">
        {plan.weekdays.map((w) => (
          <div key={w.day} className="rounded-xl border border-white/10 bg-white/5 p-2">
            <p className="mb-1 text-white">{days[w.day]}</p>
            <p className="text-white/70">{w.focus}</p>
            {w.workout ? <p className="text-xs text-white/50">{w.workout}</p> : null}
          </div>
        ))}
      </div>
    </MetricCard>
  );
}


