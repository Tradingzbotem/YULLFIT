"use client";
import React, { useMemo, useState } from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ComposedChart, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useProfileStore } from '@/lib/yullfit/store';
import { movingAverage } from '@/lib/yullfit/utils';

type Range = 7 | 30 | 90;

export default function Trends() {
  const profile = useProfileStore((s) => s.profile);
  const [range, setRange] = useState<Range>(7);

  type TrendPoint = { date: string; weight?: number; weightMA?: number; kcal: number; water: number; sleep: number; stress: number };

  const data: TrendPoint[] = useMemo(() => {
    if (!profile) return [] as TrendPoint[];
    const dates = Object.keys(profile.history).sort().slice(-range);
    const weights = dates.map((d) => profile.history[d]?.measures?.weightKg);
    const kcal = dates.map((d) => profile.history[d]?.meals.reduce((a, m) => a + m.kcal, 0) ?? 0);
    const water = dates.map((d) => profile.history[d]?.waterMl ?? 0);
    const sleep = dates.map((d) => profile.history[d]?.sleepStress?.sleepHours ?? 0);
    const stress = dates.map((d) => profile.history[d]?.sleepStress?.stress ?? 0);
    const ma = movingAverage(weights, 3);
    return dates.map((d, i) => ({
      date: d.slice(5),
      weight: weights[i],
      weightMA: Number.isFinite(ma[i]) ? ma[i] : undefined,
      kcal: kcal[i],
      water: water[i],
      sleep: sleep[i],
      stress: stress[i],
    }));
  }, [profile, range]);

  const kcalTarget = profile?.goals.macroTargets.kcal ?? 2000;

  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        {[7, 30, 90].map((r) => (
          <button
            key={r}
            onClick={() => setRange(r as Range)}
            className={`rounded-xl px-3 py-1 text-xs ${range === r ? 'bg-white/10 text-white' : 'text-white/70 hover:bg-white/10'}`}
          >
            {r} dni
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
          <h4 className="mb-2 text-sm text-white">Waga</h4>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.5)" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.1)' }} />
                <Line type="monotone" dataKey="weight" stroke="#f0abfc" dot={false} />
                <Line type="monotone" dataKey="weightMA" stroke="#a78bfa" dot={false} strokeDasharray="4 4" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
          <h4 className="mb-2 text-sm text-white">Kalorie</h4>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="kcalArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a21caf" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#6d28d9" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.5)" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.1)' }} />
                <Area type="monotone" dataKey="kcal" stroke="#a21caf" fillOpacity={1} fill="url(#kcalArea)" />
                {/* Target line via ReferenceLine would be ideal; simple line here */}
                <Line type="monotone" dataKey={() => kcalTarget} stroke="#ef4444" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
          <h4 className="mb-2 text-sm text-white">Woda</h4>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.5)" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.1)' }} />
                <Bar dataKey="water" fill="#6d28d9" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
          <h4 className="mb-2 text-sm text-white">Sen / Stres</h4>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" stroke="rgba(255,255,255,0.5)" tickLine={false} axisLine={false} />
                <YAxis yAxisId="right" orientation="right" stroke="rgba(255,255,255,0.5)" tickLine={false} axisLine={false} domain={[0, 5]} />
                <Tooltip contentStyle={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.1)' }} />
                <Line yAxisId="left" type="monotone" dataKey="sleep" stroke="#22d3ee" dot={false} />
                <Bar yAxisId="right" dataKey="stress" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}


