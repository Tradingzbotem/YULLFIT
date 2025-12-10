export const dynamic = 'force-dynamic';
export const revalidate = 0;
import React from 'react';
import { listRecentSleepEntries, saveSleep, getSleepStats, deleteSleep } from '@/app/konto/actions/sleep';
import { toLocalIsoDate } from '@/lib/yullfit/utils';

// use local calendar date to avoid timezone shifting into previous/next day

function minutesToHHMM(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function hhmmToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map((s) => Number(s));
  if (!Number.isFinite(h) || !Number.isFinite(m)) return 0;
  return h * 60 + m;
}

function MiniChart({ values, maxValue }: { values: number[]; maxValue: number }) {
  const max = Math.max(1, maxValue, ...values);
  return (
    <div className="mt-2 flex items-end gap-1">
      {values.map((v, i) => {
        const h = Math.round((v / max) * 40);
        return <div key={i} className="w-2 rounded bg-fuchsia-500/60" style={{ height: `${h || 2}px` }} title={`${v} min`} />;
      })}
    </div>
  );
}

export default async function SenPage() {
  const today = toLocalIsoDate(new Date());
  const rows = await listRecentSleepEntries(14);
  const stats = await getSleepStats(14);
  const durations = rows.slice().reverse().map((r) => r.payload.durationMin as number);

  return (
    <main className="mx-auto max-w-3xl px-4 py-6 text-white">
      <h1 className="mb-4 text-xl font-semibold tracking-tight">Sen</h1>

      <form
        action={async (formData: FormData) => {
          'use server';
          const hhmm = String(formData.get('hhmm') ?? '00:00');
          formData.set('durationMin', String(hhmmToMinutes(hhmm)));
          await saveSleep(undefined, formData);
        }}
        className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className="flex flex-col gap-1 text-sm text-white/70">
            <span>Data</span>
            <input name="date" type="date" defaultValue={today} className="rounded-xl border border-white/10 bg-transparent px-3 py-2 text-white/90 outline-none" />
          </label>
          <label className="flex flex-col gap-1 text-sm text-white/70">
            <span>Czas snu</span>
            <input name="hhmm" type="time" step={60} defaultValue="08:00" className="rounded-xl border border-white/10 bg-transparent px-3 py-2 text-white/90 outline-none" />
          </label>
          <label className="flex flex-col gap-1 text-sm text-white/70">
            <span>Ocena dnia (1–10)</span>
            <input name="rating" type="number" min={1} max={10} defaultValue={7} className="rounded-xl border border-white/10 bg-transparent px-3 py-2 text-white/90 outline-none" />
          </label>
        </div>
        <input type="hidden" name="durationMin" />
        <div className="mt-3">
          <button className="rounded-xl bg-gradient-to-br from-fuchsia-600 to-violet-600 px-4 py-2 text-sm font-medium text-white shadow">Zapisz</button>
        </div>
      </form>

      <section className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
        <h2 className="mb-1 text-sm font-medium text-white/90">Ostatnie 14 dni</h2>
        <p className="text-xs text-white/60">Śr. sen: {Math.round(stats.avgDurationMin)} min • Śr. ocena: {stats.avgRating}</p>
        <MiniChart values={durations} maxValue={8 * 60} />
        <ul className="mt-3 divide-y divide-white/10 text-sm text-white/80">
          {rows.map((r) => {
            const p = r.payload;
            return (
              <li key={r.id} className="flex items-center justify-between py-2">
                <div className="text-white/70">{r.date}</div>
                <div className="flex items-center gap-3">
                  <div className="font-medium text-white/90">{minutesToHHMM(p.durationMin)} h • ocena {p.rating}</div>
                  <form
                    action={async (formData: FormData) => {
                      'use server';
                      formData.set('id', r.id);
                      await deleteSleep(undefined, formData);
                    }}
                  >
                    <input type="hidden" name="id" />
                    <button className="rounded-lg border border-white/15 px-2 py-1 text-xs text-white/70 hover:text-white/90">
                      Usuń
                    </button>
                  </form>
                </div>
              </li>
            );
          })}
          {!rows.length && <li className="py-2 text-white/60">Brak wpisów</li>}
        </ul>
      </section>
    </main>
  );
}


