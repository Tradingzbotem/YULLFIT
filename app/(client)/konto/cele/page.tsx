export const dynamic = 'force-dynamic';
export const revalidate = 0;
import { listGoals, saveGoal } from '@/app/(client)/konto/actions/goals';
import type { DbRecord } from '@/lib/db';
import type { GoalPlan } from '@/lib/schemas/konto';

export default async function GoalsPage() {
  const rows = await listGoals();
  const activeCount = rows.filter((r) => (r.payload as GoalPlan).status === 'active').length;
  const today = new Date().toISOString().slice(0, 10);

  return (
    <main className="text-white">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-lg font-semibold">Cele i plan</h1>
        <div className="text-sm text-white/60">Aktywne: {activeCount}</div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
          <h2 className="mb-2 text-sm font-semibold">Dodaj cel</h2>
          <form
            action={async (formData: FormData) => {
              'use server';
              await saveGoal(undefined, formData);
            }}
            className="grid grid-cols-2 gap-2"
          >
            <input name="id" placeholder="ID" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
            <input name="title" placeholder="Tytuł" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
            <input name="from" type="date" defaultValue={today} className="rounded-xl border border-white/10 bg-white/10 p-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
            <input name="to" type="date" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
            <textarea name="notes" placeholder="Notatki" rows={3} className="col-span-2 w-full resize-none rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
            <select name="status" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60">
              <option value="active">Aktywny</option>
              <option value="done">Zrobiony</option>
            </select>
            <button className="rounded-xl bg-gradient-to-br from-fuchsia-600 to-violet-600 px-4 py-2 text-white">Zapisz</button>
          </form>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
          <h2 className="mb-2 text-sm font-semibold">Lista celów</h2>
          <ul className="space-y-2">
            {rows.map((r: DbRecord<GoalPlan>) => (
              <li key={r.id} className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">{r.payload.title}</div>
                    <div className="text-xs text-white/60">{r.payload.from} → {r.payload.to}</div>
                  </div>
                  <span className={`text-xs ${(r.payload.status === 'done') ? 'text-green-400' : 'text-fuchsia-300'}`}>{r.payload.status}</span>
                </div>
                {r.payload.notes && <p className="mt-1 text-sm text-white/70">{r.payload.notes}</p>}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}


