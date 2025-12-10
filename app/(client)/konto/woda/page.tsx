export const dynamic = 'force-dynamic';
export const revalidate = 0;
import { listWater, saveWaterAction, undoLastWater, deleteWaterAction } from '@/app/(client)/konto/actions/water';
import TodayHiddenInput from '@/app/(client)/konto/components/TodayHiddenInput';
import DayEntriesList from '@/app/(client)/konto/components/DayEntriesList';
import type { DbRecord } from '@/lib/db';
import type { WaterEntry } from '@/lib/schemas/konto';

function formatRangeDays(endIso: string, days: number): string[] {
  const dates: string[] = [];
  const end = new Date(endIso);
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(end);
    d.setUTCDate(end.getUTCDate() - i);
    dates.push(d.toISOString().slice(0, 10));
  }
  return dates;
}

export default async function WaterPage({ searchParams }: { searchParams?: Promise<{ range?: string }> }) {
  const today = new Date().toISOString().slice(0, 10);
  const sp = searchParams ? await searchParams : undefined;
  const days = sp?.range === '14' ? 14 : 7;
  const weekDates = formatRangeDays(today, days);
  const from = weekDates[0];
  const to = weekDates[weekDates.length - 1];
  const todayLocal = new Date();
  const tzOffset = todayLocal.getTimezoneOffset();
  const todayLocalIso = new Date(todayLocal.getTime() - tzOffset * 60_000).toISOString().slice(0, 10);
  const rows = await listWater(from, to);
  const paramDay = (sp as unknown as { d?: string } | undefined)?.d;
  const latestWithRows = (rows as Array<DbRecord<WaterEntry>>).find((r) => weekDates.includes(r.date))?.date;
  const selectedDay = paramDay && weekDates.includes(paramDay)
    ? paramDay
    : (latestWithRows ?? todayLocalIso);
  const perDay: Record<string, number> = {};
  for (const d of weekDates) perDay[d] = 0;
  for (const r of rows as Array<DbRecord<WaterEntry>>) perDay[r.date] = (perDay[r.date] ?? 0) + Number(r.payload.ml ?? 0);
  const totalToday = perDay[today] ?? 0;

  return (
    <main className="text-white">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-lg font-semibold">Woda</h1>
        <div className="text-sm text-white/60">
          Zakres: <a href="?range=7" className={`ml-1 ${days === 7 ? 'text-white' : 'text-white/60 underline'}`}>7 dni</a> · <a href="?range=14" className={`${days === 14 ? 'text-white' : 'text-white/60 underline'}`}>14 dni</a>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
          <h2 className="mb-2 text-sm font-semibold">Dzisiejszy wynik</h2>
          <form action={saveWaterAction} className="flex items-center gap-2">
            <TodayHiddenInput name="date" />
            <input name="ml" type="number" placeholder="ml" className="w-40 rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
            <button className="rounded-xl bg-gradient-to-br from-fuchsia-600 to-violet-600 px-4 py-2 text-white">Dodaj</button>
          </form>
          <div className="mt-3 text-sm text-white/70">Suma dziś: {perDay[todayLocalIso] ?? 0} ml</div>
          <div className="mt-2 text-xs text-white/50 flex items-center gap-2">
            <span>Wpisy dnia:</span>
            <div className="flex flex-wrap gap-1">
              {weekDates.map((d) => (
                <a
                  key={d}
                  href={`?range=${days}${d ? `&d=${d}` : ''}`}
                  className={`rounded px-2 py-0.5 ${d === selectedDay ? 'bg-white/20 text-white' : 'bg-white/10 text-white/70 hover:bg-white/15'}`}
                >
                  {d.slice(5)}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-white/70">
            {(() => {
              const dayRows = (rows as Array<DbRecord<WaterEntry>>).filter((r) => r.date === selectedDay && Number(r.payload.ml ?? 0) !== 0);
              const hasAny = dayRows.length > 0;
              return (
                <>
                  <DayEntriesList initial={dayRows.map((r) => ({ id: r.id, ml: Number(r.payload.ml ?? 0) }))} />
                  {hasAny && selectedDay === todayLocalIso && (
                    <form action={undoLastWater}>
                      <input type="hidden" name="date" value={todayLocalIso} />
                      <input type="hidden" name="lastMl" value={Math.max(0, Number(dayRows[0]?.payload.ml ?? 0))} />
                      <button className="ml-2 rounded-md border border-white/10 bg-white/10 px-2 py-0.5 text-[11px] hover:bg-white/15">Cofnij ostatnie</button>
                    </form>
                  )}
                </>
              );
            })()}
          </div>
          <div className="mt-2 flex gap-2">
            {[250, 500, 750].map((ml) => (
              <form key={ml} action={saveWaterAction}>
                <TodayHiddenInput name="date" />
                <input type="hidden" name="ml" value={ml} />
                <button className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm transition-transform hover:scale-[1.03] active:scale-95">+{ml} ml</button>
              </form>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
          <h2 className="mb-2 text-sm font-semibold">Tydzień</h2>
          <div className={`grid ${days === 14 ? 'grid-cols-14' : 'grid-cols-7'} gap-2 text-center text-xs`} style={{ gridTemplateColumns: `repeat(${days}, minmax(0, 1fr))` }}>
            {weekDates.map((d, idx) => {
              const max = Math.max(...Object.values(perDay));
              const val = perDay[d] ?? 0;
              const h = max > 0 ? Math.round((val / max) * 48) : 2; // 0..48px
              return (
                <div key={d} className="rounded-xl border border-white/10 bg-white/5 p-2 flex flex-col items-center justify-end gap-1">
                  <div className="h-12 w-6 rounded bg-gradient-to-t from-fuchsia-700 to-violet-500 transition-all duration-700" style={{ height: `${Math.max(2, h)}px`, transitionDelay: `${idx * 20}ms` }} />
                  <div className="text-white/60">{d.slice(5)}</div>
                  <div className="text-white/80">{val} ml</div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}


