import type { DbRecord } from '@/lib/db';
import type { Message, MeasureEntry, WaterEntry, GoalPlan, TrainingPlan } from '@/lib/schemas/konto';

type Activity = {
  id: string;
  type: 'message' | 'measure' | 'water' | 'goal' | 'training';
  date: string;
  summary: string;
};

export default function RecentActivity({ chat, measures, water, goals, trainings, from: _from, to: _to }: {
  chat: DbRecord<Message>[];
  measures: DbRecord<MeasureEntry>[];
  water?: DbRecord<WaterEntry>[];
  goals?: DbRecord<GoalPlan>[];
  trainings?: DbRecord<TrainingPlan>[];
  from?: string;
  to?: string;
}) {
  const items: Activity[] = [];
  for (const m of chat.slice(0, 10)) {
    const who = m.payload.from === 'user' ? 'Klient' : 'Trener';
    items.push({ id: `chat_${m.id}`, type: 'message', date: m.date, summary: `${who}: ${m.payload.text}` });
  }
  for (const mm of measures.slice(0, 10)) {
    const parts: string[] = [];
    if (typeof mm.payload.weightKg === 'number') parts.push(`${mm.payload.weightKg} kg`);
    if (typeof mm.payload.waistCm === 'number') parts.push(`pas ${mm.payload.waistCm} cm`);
    if (typeof mm.payload.hipsCm === 'number') parts.push(`biodra ${mm.payload.hipsCm} cm`);
    items.push({ id: `meas_${mm.id}`, type: 'measure', date: mm.date, summary: parts.join(' • ') || 'Pomiar' });
  }
  for (const w of (water ?? []).slice(0, 10)) {
    const ml = (w as DbRecord<WaterEntry>).payload.ml;
    items.push({ id: `water_${w.id}`, type: 'water', date: w.date, summary: `Woda: ${ml} ml` });
  }
  for (const g of (goals ?? []).slice(0, 10)) {
    const title = (g as DbRecord<GoalPlan>).payload.title;
    items.push({ id: `goal_${g.id}`, type: 'goal', date: g.date, summary: `Cel: ${title}` });
  }
  for (const t of (trainings ?? []).slice(0, 10)) {
    const title = (t as DbRecord<TrainingPlan>).payload.title ?? 'Trening';
    items.push({ id: `train_${t.id}`, type: 'training', date: t.date, summary: `Plan: ${title}` });
  }
  items.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <h2 className="mb-2 text-sm font-semibold">Ostatnie czynności</h2>
      {items.length === 0 ? (
        <p className="text-sm text-white/60">Brak aktywności</p>
      ) : (
        <ul className="text-sm text-white/80 space-y-1 max-h-[30vh] overflow-auto">
          {items.map((i) => (
            <li key={i.id} className="flex items-start gap-2">
              <span className="mt-0.5 h-2 w-2 rounded-full bg-fuchsia-400/70" />
              <div className="flex-1">
                <div className="text-white/60 text-xs">{i.date}</div>
                <div>{i.summary}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


