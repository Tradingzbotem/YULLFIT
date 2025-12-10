// ADMIN OVERVIEW: Client activity timeline grouped by day
// ADMIN TIMELINE IMPROVED: icons, stronger visual styling, clearer empty state
"use client";
import React from "react";
import { BarChart3, StickyNote, ClipboardCheck, UtensilsCrossed, MessageSquare } from "lucide-react";

export type TimelineItem = { time: string; type: 'measurement' | 'note' | 'plan' | 'diet' | 'message' | 'other'; text: string };
export type TimelineGroup = { date: string; items: TimelineItem[] };

function dayLabel(dateYmd: string) {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const d = new Date(dateYmd);
    const ymd = dateYmd;
    const yesterday = new Date();
    yesterday.setUTCDate(yesterday.getUTCDate() - 1);
    const ymdYesterday = yesterday.toISOString().slice(0, 10);
    if (ymd === today) return 'Dziś';
    if (ymd === ymdYesterday) return 'Wczoraj';
    return ymd;
  } catch {
    return dateYmd;
  }
}

function TypeBadge({ type }: { type: TimelineItem['type'] }) {
  const map: Record<TimelineItem['type'], string> = {
    measurement: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
    note: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
    plan: 'bg-violet-500/20 text-violet-300 border-violet-400/30',
    diet: 'bg-pink-500/20 text-pink-300 border-pink-400/30',
    message: 'bg-sky-500/20 text-sky-300 border-sky-400/30',
    other: 'bg-neutral-500/20 text-neutral-300 border-neutral-400/30',
  };
  return <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${map[type]}`}>{type}</span>;
}

export default function ClientTimeline({ groups }: { groups: TimelineGroup[] }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <h3 className="text-sm font-semibold mb-3">Aktywność dzienna</h3>
      {groups.length === 0 ? (
        <p className="text-sm text-white/60">Brak aktywności dla tego klienta</p>
      ) : (
        <div className="space-y-4">
          {groups.map((g) => (
            <div key={g.date}>
              <div className="text-sm font-semibold text-white mb-2">{dayLabel(g.date)}</div>
              <ul className="space-y-2">
                {g.items.map((it, idx) => (
                  <li key={`${g.date}_${idx}`} className="flex items-start gap-3">
                    <div className="w-12 shrink-0 text-xs text-white/60 mt-0.5">{it.time}</div>
                    <div className="grow rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/10 p-3">
                      <div className="mb-1 flex items-center gap-2">
                        <TypeBadge type={it.type} />
                        {it.type === 'measurement' && <BarChart3 size={14} className="text-emerald-300" aria-hidden />}
                        {it.type === 'note' && <StickyNote size={14} className="text-amber-300" aria-hidden />}
                        {it.type === 'plan' && <ClipboardCheck size={14} className="text-violet-300" aria-hidden />}
                        {it.type === 'diet' && <UtensilsCrossed size={14} className="text-pink-300" aria-hidden />}
                        {it.type === 'message' && <MessageSquare size={14} className="text-sky-300" aria-hidden />}
                      </div>
                      <div className="text-[13px] text-white/90 whitespace-pre-wrap leading-relaxed">{it.text}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}


