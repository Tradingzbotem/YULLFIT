"use client";
import React, { useMemo } from 'react';
import MetricCard from './MetricCard';
import { useProfileStore } from '@/lib/yullfit/store';
import { ensureDayShape } from '@/lib/yullfit/utils';
import { PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer, Tooltip } from 'recharts';

export default function MacrosWidget() {
  // Gate rendering dynamic, client-only values until after mount to avoid hydration mismatches
  const [isHydrated, setIsHydrated] = React.useState(false);
  React.useEffect(() => {
    setIsHydrated(true);
  }, []);
  const selectedDate = useProfileStore((s) => s.selectedDate);
  const macros = useProfileStore((s) => s.macrosFor(selectedDate));
  const profile = useProfileStore((s) => s.profile);
  // Usuwamy automatyczną synchronizację z serwera, aby makra zmieniały się tylko po faktycznym dodaniu/odjęciu pozycji przez użytkownika.
  const goals = useProfileStore((s) => s.profile?.goals);

  const defaults = { kcal: 2000, protein: 140, carbs: 200, fat: 70 };
  const kcalTarget = goals?.macroTargets.kcal ?? defaults.kcal;
  const safeDenom = kcalTarget > 0 ? kcalTarget : defaults.kcal;
  // Hydracja + wymagany profil: zanim profil się załaduje pokazujemy 0
  const visibleKcal = isHydrated && profile ? Math.round(macros.kcal) : 0;
  const visibleProtein = isHydrated && profile ? Math.round(macros.protein) : 0;
  const visibleCarbs = isHydrated && profile ? Math.round(macros.carbs) : 0;
  const visibleFat = isHydrated && profile ? Math.round(macros.fat) : 0;
  const pct = Math.min(1, Math.max(0, visibleKcal / safeDenom));

  const chartData = useMemo(
    () => [{ name: 'kcal', value: Math.min(100, Math.round((visibleKcal / safeDenom) * 100)), fill: 'url(#kcalGradient)' }],
    [visibleKcal, safeDenom],
  );

  return (
    <MetricCard
      title="Kalorie"
      value={`${visibleKcal} / ${kcalTarget} kcal`}
      sub={`B: ${Math.round(visibleProtein)}g • W: ${Math.round(visibleCarbs)}g • T: ${Math.round(visibleFat)}g`}
      progress={pct > 1 ? 1 : pct}
      right={
        isHydrated ? (
          <div className="size-20">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="70%" outerRadius="100%" data={chartData} startAngle={90} endAngle={-270}>
                <defs>
                  <linearGradient id="kcalGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#a21caf" />
                    <stop offset="100%" stopColor="#6d28d9" />
                  </linearGradient>
                </defs>
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <RadialBar dataKey="value" cornerRadius={8} />
                <Tooltip contentStyle={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.1)' }} />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="size-20" />
        )
      }
    >
      <div className="mt-3 space-y-2">
        {[
          { label: 'Białko', value: visibleProtein, target: goals?.macroTargets.protein ?? defaults.protein },
          { label: 'Węgle', value: visibleCarbs, target: goals?.macroTargets.carbs ?? defaults.carbs },
          { label: 'Tłuszcz', value: visibleFat, target: goals?.macroTargets.fat ?? defaults.fat },
        ].map((m) => (
          <div key={m.label}>
            <div className="mb-1 flex justify-between text-xs text-white/60">
              <span>{m.label}</span>
              <span>
                {Math.round(m.value)} / {m.target} g
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full bg-gradient-to-r from-fuchsia-600 to-violet-600" style={{ width: `${Math.min(100, Math.round((m.target > 0 ? (m.value / m.target) : 0) * 100))}%` }} />
            </div>
          </div>
        ))}
      </div>
    </MetricCard>
  );
}


