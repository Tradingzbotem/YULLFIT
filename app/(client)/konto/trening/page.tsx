export const dynamic = 'force-dynamic';
export const revalidate = 0;
import { listPlans, savePlan, toggleBlockDone } from '@/app/(client)/konto/actions/training';
import type { DbRecord } from '@/lib/db';
import type { TrainingPlan, TrainingBlock } from '@/lib/schemas/konto';
// imports above are used only within server actions inline

function Heading({ children }: { children: React.ReactNode }) {
  return <h1 className="text-lg font-semibold text-white">{children}</h1>;
}

function Section({ children }: { children: React.ReactNode }) {
  return <section className="rounded-2xl border border-white/10 bg-white/5 p-4 text-white/80 backdrop-blur-md">{children}</section>;
}

export default async function TrainingPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const isAdmin = sp?.admin === '1';
  const today = new Date();
  const startOfWeek = new Date(today);
  const day = startOfWeek.getUTCDay() || 7;
  startOfWeek.setUTCDate(startOfWeek.getUTCDate() - (day - 1));
  const from = startOfWeek.toISOString().slice(0, 10);
  const to = new Date(Date.UTC(startOfWeek.getUTCFullYear(), startOfWeek.getUTCMonth(), startOfWeek.getUTCDate() + 6)).toISOString().slice(0, 10);
  const plans = await listPlans(from, to);
  // Build overlay of toggled blocks from update entries
  const toggleByPlan: Record<string, Record<number, boolean>> = {};
  for (const r of plans as Array<DbRecord<TrainingPlan>>) {
    const p = r.payload as TrainingPlan;
    if (p?.title === 'update' && Array.isArray(p?.blocks) && typeof p?.id === 'string') {
      const planId = p.id as string;
      const block = p.blocks[0];
      const name: string = block?.name ?? '';
      if (name.startsWith('#toggle:')) {
        const idx = Number(name.split(':')[1] ?? '-1');
        if (!Number.isNaN(idx)) {
          toggleByPlan[planId] = toggleByPlan[planId] ?? {};
          toggleByPlan[planId][idx] = !!block?.done;
        }
      }
    }
  }
  const basePlans = (plans as Array<DbRecord<TrainingPlan>>).filter((r) => (r.payload as TrainingPlan)?.title !== 'update');

  return (
    <main className="text-white">
      <div className="mb-6 flex items-center justify-between">
        <Heading>Trening</Heading>
        <div className="text-sm text-white/60">Zakres: {from} — {to}</div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Section>
          <h2 className="mb-2 text-sm font-semibold">Plan</h2>
          {basePlans.length === 0 && <p>Brak planu na ten tydzień.</p>}
          {basePlans.map((p: DbRecord<TrainingPlan>) => (
            <div key={p.id} className="mb-4 rounded-xl border border-white/10 p-4">
              <div className="mb-2 flex items-center justify-between">
                <div className="font-medium">{p.payload.title}</div>
                <div className="text-xs text-white/60">{String(p.date)}</div>
              </div>
              <div className="space-y-2">
                {Array.isArray(p.payload.blocks) && p.payload.blocks.map((b: TrainingBlock, idx: number) => {
                  const planId: string = p.payload.id;
                  const overlay = toggleByPlan[planId]?.[idx];
                  const isDone = overlay != null ? overlay : (b.done === true);
                  return (
                    <form
                      key={idx}
                      action={async () => {
                        'use server';
                        await toggleBlockDone(p.payload.id, idx, !isDone);
                      }}
                      className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-3"
                    >
                      <div>
                        <div className="text-sm font-medium">{b.name}</div>
                        <div className="text-xs text-white/60">{b.reps} • serie: {b.sets}</div>
                      </div>
                      <button type="submit" className={`rounded-xl px-3 py-1 text-sm ${isDone ? 'bg-green-600' : 'bg-gradient-to-br from-fuchsia-600 to-violet-600'}`}>
                        {isDone ? 'Zrobione' : 'Oznacz jako zrobione'}
                      </button>
                    </form>
                  )
                })}
              </div>
            </div>
          ))}
        </Section>

        {isAdmin && (
          <Section>
            <h2 className="mb-2 text-sm font-semibold">Tryb admina — wklej plan JSON</h2>
            <form
              action={async (formData: FormData) => {
                'use server';
                await savePlan(undefined, formData);
              }}
            >
              <textarea name="json" rows={16} className="w-full resize-none rounded-xl border border-white/10 bg-white/10 p-3 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" placeholder='{ "id": "plan-2025w42", "date": "YYYY-MM-DD", "title": "Tydzień 42", "blocks": [ { "name": "Przysiad", "sets": 5, "reps": "5x5" } ] }' />
              <button type="submit" className="mt-3 rounded-xl bg-gradient-to-br from-fuchsia-600 to-violet-600 px-4 py-2 text-white">Zapisz plan</button>
            </form>
          </Section>
        )}
      </div>
    </main>
  );
}


