"use client";
import React from 'react';

type Props = {
  title: string;
  value: string;
  sub?: string;
  progress?: number; // 0..1
  right?: React.ReactNode;
  children?: React.ReactNode;
};

export default function MetricCard({ title, value, sub, progress, right, children }: Props) {
  const pct = Math.max(0, Math.min(1, progress ?? 0));
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-white/80 backdrop-blur-md shadow-[0_10px_50px_rgba(0,0,0,0.35)]">
      <div className="mb-2 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-white/50">{title}</p>
          <p className="text-lg font-semibold text-white">{value}</p>
          {sub ? <p className="text-xs text-white/60">{sub}</p> : null}
        </div>
        {right}
      </div>
      {typeof progress === 'number' ? (
        <div className="mb-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full bg-gradient-to-r from-fuchsia-600 to-violet-600" style={{ width: `${(pct * 100).toFixed(0)}%` }} />
        </div>
      ) : null}
      {children}
    </div>
  );
}


