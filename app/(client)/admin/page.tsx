import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { getSessionEmailFromCookie, isAdminEmail } from '@/lib/yullfit/utils';
import { adminAddNote, adminAddWater, coachPushPlan, adminListClientChat, adminListClientMeasures, adminListClientWater, adminListClientGoals, adminListClientTrainings, listClients } from '@/app/(client)/konto/actions/trainer';
import { adminSendMessage } from '@/app/(client)/admin/actions';
import type { DbRecord } from '@/lib/db';
import { listEntries } from '@/lib/db';
import type { Message, MeasureEntry, WaterEntry, GoalPlan, TrainingPlan } from '@/lib/schemas/konto';
import AdminHeaderActions from './AdminHeaderActions';
import ClientSearch from './ClientSearch';
import RecentActivity from './RecentActivity';
import MessageSendBox from './MessageSendBox';
import UnreadBadge from './UnreadBadge';
import DateFilter from './DateFilter';
import AdminSentHistory from './AdminSentHistory';
import ClientSummaryCard from '@/components/admin/ClientSummaryCard';
import LastMeasurementCard from '@/components/admin/LastMeasurementCard';
import ClientTimeline, { type TimelineGroup } from '@/components/admin/ClientTimeline';
import ClientMeasurementsCard from '@/components/admin/ClientMeasurementsCard';
import ClientsList from '@/components/admin/ClientsList';
import QuickActions from './components/QuickActions';
import AdminChatThread from './components/AdminChatThread';

export default async function AdminPage({ searchParams }: { searchParams?: Promise<{ client?: string; from?: string; to?: string }> }) {
  const cookie = await cookies();
  const email = getSessionEmailFromCookie(cookie.get('session')?.value ?? '');
  const allowed = isAdminEmail(email);
  const clients = await listClients();
  const initialClient = clients[0] ?? '';
  const sp = (await searchParams) ?? {};
  const selectedClient = decodeURIComponent(sp.client ?? initialClient ?? '');
  const from = sp.from ?? undefined;
  const to = sp.to ?? undefined;
  const chat = selectedClient ? await adminListClientChat(selectedClient, 50) : [];
  const measures = selectedClient ? await adminListClientMeasures(selectedClient, 12) : [];
  const water = selectedClient ? await adminListClientWater(selectedClient, from, to, 50) : [];
  const goals = selectedClient ? await adminListClientGoals(selectedClient, from, to, 20) : [];
  const trainings = selectedClient ? await adminListClientTrainings(selectedClient, from, to, 20) : [];

  // Certificate unlock status for the selected client
  const relations = selectedClient
    ? await listEntries<{ type?: string; unlocked?: boolean }>(selectedClient, 'relations', { order: 'desc', limit: 50 })
    : [];
  const certFlag = relations.find((r) => (r.payload?.type ?? '') === 'certificate_unlock');
  const certUnlocked = !!certFlag?.payload?.unlocked;

  // ADMIN OVERVIEW: fetch aggregated overview for selected client (read-only)
  let overview: {
    profile: { id: string; email: string; name?: string | null; registeredAt: string; about?: string | null };
    lastMeasurement?: { date: string; weight?: number | null; waist?: number | null; hips?: number | null; chest?: number | null };
    timeline: TimelineGroup[];
  } | null = null;
  try {
    if (selectedClient) {
      const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
      const res = await fetch(`${base}/api/admin/client/${encodeURIComponent(selectedClient)}/overview?limit=30`, { cache: 'no-store' });
      if (res.ok) {
        overview = await res.json();
      }
    }
  } catch {
    overview = null;
  }

  async function refetchClientOverview() {
    'use server';
    revalidatePath('/admin');
  }

  return (
    <main className="text-white">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">Admin</h1>
          <p className="text-xs text-white/60 mt-1">Zarządzanie treściami i komunikacją z klientami</p>
        </div>
        <div className="flex items-center gap-3">
          {selectedClient && (
            <div className="text-xs text-white/60 hidden sm:flex items-center gap-2">
              <span>Wybrany klient: <span className="text-white/80">{selectedClient}</span></span>
              <span className={[
                'rounded-full border px-2 py-0.5',
                certUnlocked
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                  : 'border-white/10 bg-white/5 text-white/60',
              ].join(' ')}>
                Certyfikat: {certUnlocked ? 'odblokowany' : 'zablokowany'}
              </span>
            </div>
          )}
          <AdminHeaderActions />
        </div>
      </div>

      <div className="mb-4 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="flex items-center justify-end gap-4">
          <DateFilter />
        </div>
      </div>

      {
        !allowed && (
          <div className="mb-6 rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white/70">
            Panel admina jest wyłączony. Ustaw <code>ADMIN_EMAILS</code> lub <code>COACH_EMAILS</code> z Twoim emailem.
          </div>
        )
      }

      {/* ADMIN LAYOUT: two-column grid with sticky left column on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)] gap-6">
        {/* Left column (mobile) */}
        <div className="lg:hidden space-y-4">
          <div>
            <h2 className="mb-3 text-sm font-semibold">Klienci</h2>
            <ClientsList selected={selectedClient} />
          </div>
          {selectedClient && (
            <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-white/70">
              Status certyfikatu: <span className={certUnlocked ? 'text-emerald-300' : 'text-white/60'}>{certUnlocked ? 'odblokowany' : 'zablokowany'}</span>
            </div>
          )}
          <QuickActions
            selectedClient={selectedClient ? { id: overview?.profile.id ?? '', email: overview?.profile.email ?? selectedClient } : null}
            onSaved={refetchClientOverview}
          />
        </div>

        {/* Left column (desktop) */}
        <aside className="hidden lg:block lg:col-span-1">
          <div className="lg:sticky lg:top-20 lg:self-start">
            <div className="max-h-[calc(100vh-140px)] overflow-y-auto pr-2 space-y-4">
              <div>
                <h2 className="mb-3 text-sm font-semibold">Klienci</h2>
                <ClientsList selected={selectedClient} />
              </div>
              {selectedClient && (
                <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-white/70">
                  Status certyfikatu: <span className={certUnlocked ? 'text-emerald-300' : 'text-white/60'}>{certUnlocked ? 'odblokowany' : 'zablokowany'}</span>
                </div>
              )}
              <QuickActions
                selectedClient={selectedClient ? { id: overview?.profile.id ?? '', email: overview?.profile.email ?? selectedClient } : null}
                onSaved={refetchClientOverview}
              />
            </div>
          </div>
        </aside>

        {/* Right column */}
        <section className="lg:col-span-1 min-w-0">
          {/* ADMIN OVERVIEW: Client Overview block */}
          {selectedClient ? (
            // ADMIN MEASUREMENTS: reorganized overview grid (left: profile + measurements, right: timeline)
            <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              <div className="grid grid-cols-1 gap-4">
                <ClientSummaryCard
                  email={overview?.profile.email ?? selectedClient}
                  name={overview?.profile.name}
                  registeredAt={overview?.profile.registeredAt ?? new Date().toISOString()}
                  about={overview?.profile.about ?? null}
                />
                <LastMeasurementCard
                  date={overview?.lastMeasurement?.date}
                  weight={overview?.lastMeasurement?.weight}
                  waist={overview?.lastMeasurement?.waist}
                  hips={overview?.lastMeasurement?.hips}
                  chest={overview?.lastMeasurement?.chest}
                />
                {/* ADMIN MEASUREMENTS: new measurements card with chart and table */}
                <ClientMeasurementsCard records={measures as unknown as Array<{ id: string; date: string; payload: { weightKg?: number | null; waistCm?: number | null; hipsCm?: number | null; chestCm?: number | null } }>} />
              </div>
              <div className="grid grid-cols-1 gap-4">
                <ClientTimeline groups={overview?.timeline ?? []} />
              </div>
            </section>
          ) : (
            <section className="rounded-2xl border border-white/10 bg-white/5 p-8 text-white/70">
              Wybierz klienta z listy po lewej.
            </section>
          )}

          {/* Inbox */}
          <section className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold inline-flex items-center">
                Wiadomości
                <UnreadBadge client={selectedClient} latestId={(chat as DbRecord<Message>[])[0]?.id} />
              </h2>
              {selectedClient && <span className="text-xs text-white/50">{selectedClient}</span>}
            </div>

            {chat.length === 0 ? (
              <p className="text-sm text-white/60">Brak wiadomości</p>
            ) : (
              <AdminChatThread clientEmail={selectedClient} chat={chat as DbRecord<Message>[]} />
            )}

            <MessageSendBox
              action={async (formData: FormData) => {
                'use server';
                if (!selectedClient) return;
                formData.set('clientEmail', selectedClient);
                const { adminSendMessage } = await import('./actions');
                await adminSendMessage(formData);
              }}
            />
          </section>

          {/* Measures */}
          <section className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold">Pomiary</h2>
              {selectedClient && <span className="text-xs text-white/50">{selectedClient}</span>}
            </div>
            {measures.length === 0 ? (
              <p className="text-sm text-white/60">Brak pomiarów</p>
            ) : (
              <div className="overflow-auto">
                <table className="w-full text-sm">
                  <thead className="text-white/60">
                    <tr>
                      <th className="py-2 pr-4 text-left">Data</th>
                      <th className="py-2 pr-4 text-left">Waga</th>
                      <th className="py-2 pr-4 text-left">Pas</th>
                      <th className="py-2 pr-4 text-left">Biodra</th>
                      <th className="py-2 pr-4 text-left">Klatka</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(measures as DbRecord<MeasureEntry>[]).map((m) => (
                      <tr key={m.id} className="border-t border-white/10">
                        <td className="py-2 pr-4">{m.date}</td>
                        <td className="py-2 pr-4">{m.payload.weightKg ?? '-'}</td>
                        <td className="py-2 pr-4">{m.payload.waistCm ?? '-'}</td>
                        <td className="py-2 pr-4">{m.payload.hipsCm ?? '-'}</td>
                        <td className="py-2 pr-4">{m.payload.chestCm ?? '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Sent history */}
          <AdminSentHistory chat={chat as DbRecord<Message>[]} trainings={trainings as DbRecord<TrainingPlan>[]} />

          {/* Recent Activity */}
          <RecentActivity
            chat={chat as DbRecord<Message>[]}
            measures={measures as DbRecord<MeasureEntry>[]}
            water={water as DbRecord<WaterEntry>[]}
            goals={goals as DbRecord<GoalPlan>[]}
            trainings={trainings as DbRecord<TrainingPlan>[]}
            from={from}
            to={to}
          />
        </section>
      </div>

      {/* End main content */}
    </main >
  );
}


