import Link from 'next/link';
import type { AdminClientSummary } from '@/lib/admin/actions';
import { adminCreatePtSlotRangeAction } from '@/lib/admin/actions';
import type { PtSlotView } from '@/lib/calendar';
import { formatPolishDayLabel } from '@/lib/admin/availability-range';
import { formatActivityWhen, type AdminInboxItem } from '@/lib/admin/activity-model';
import { adminContactHref, adminHref } from '@/lib/admin/paths';
import AdminQuickAddSlot from '@/components/admin/AdminQuickAddSlot';
import ClientListSidebar from '@/components/admin/ClientListSidebar';

function bookerName(slot: PtSlotView) {
  return slot.bookedByName?.trim() || slot.bookedBy || 'Klientka';
}

function statusLabel(status: PtSlotView['status']) {
  return status === 'booked' ? 'Zarezerwowany' : 'Wolny';
}

export default function AdminHome({
  clients,
  contactMessages,
  upcomingTrainings,
  today,
  month,
}: {
  clients: AdminClientSummary[];
  contactMessages: AdminInboxItem[];
  upcomingTrainings: PtSlotView[];
  today: string;
  month: string;
}) {
  const recentContact = [...contactMessages]
    .sort((a, b) => {
      if (a.read !== b.read) return a.read ? 1 : -1;
      return (b.createdAt || '').localeCompare(a.createdAt || '');
    })
    .slice(0, 6);

  return (
    <div className="admin-op-dash">
      <section className="admin-op-card landing-help-card admin-op-dash__trainings rounded-[22px] border p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-[1rem] font-semibold text-white">Najbliższe treningi</h2>
          <Link href="/admin/terminy" className="inline-flex min-h-11 items-center text-[0.75rem] font-semibold text-white/75 hover:text-white">
            Terminy
          </Link>
        </div>
        {upcomingTrainings.length === 0 ? (
          <p className="text-[0.875rem] leading-relaxed text-white/70">Brak zarezerwowanych treningów w najbliższych dniach.</p>
        ) : (
          <ul className="divide-y divide-white/10">
            {upcomingTrainings.map((slot) => (
              <li key={slot.id} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-[0.9375rem] font-semibold text-white">{bookerName(slot)}</p>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.75rem] text-white/65">
                    <span>
                      {slot.date === today ? 'Dzisiaj' : formatPolishDayLabel(slot.date)} · {slot.time}
                    </span>
                    <span className="rounded-full border border-white/16 px-1.5 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.05em] text-white/80">
                      {statusLabel(slot.status)}
                    </span>
                  </p>
                </div>
                {slot.bookedBy ? (
                  <Link
                    href={adminHref('/admin/klienci', { client: slot.bookedBy, month })}
                    className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-white/18 px-3 text-[0.75rem] font-semibold text-white/90 hover:bg-white/8"
                  >
                    Zobacz
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="admin-op-card landing-help-card admin-op-dash__messages rounded-[22px] border p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-[1rem] font-semibold text-white">Wiadomości z kontaktu</h2>
          <Link href="/admin/wiadomosci" className="inline-flex min-h-11 items-center text-[0.75rem] font-semibold text-white/75 hover:text-white">
            Wszystkie
          </Link>
        </div>
        {recentContact.length === 0 ? (
          <p className="text-[0.875rem] leading-relaxed text-white/70">Nie ma jeszcze wiadomości z formularza kontaktowego.</p>
        ) : (
          <ul className="divide-y divide-white/10">
            {recentContact.map((row) => (
              <li key={row.id}>
                <Link href={adminContactHref(row.sourceId)} className="flex items-start justify-between gap-3 py-2.5">
                  <span className="min-w-0">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="truncate text-[0.9375rem] font-semibold text-white">
                        {row.actorName || row.meta?.email || 'Gość ze strony'}
                      </span>
                      {!row.read ? (
                        <span className="shrink-0 rounded-full bg-white/90 px-1.5 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.06em] text-[#2f312f]">
                          Nowe
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-0.5 block truncate text-[0.8125rem] text-white/70">
                      {row.summary || row.meta?.message || 'Wiadomość z formularza kontaktowego.'}
                    </span>
                    {row.createdAt ? (
                      <span className="mt-0.5 block text-[0.6875rem] text-white/50">{formatActivityWhen(row.createdAt)}</span>
                    ) : null}
                  </span>
                  <span className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-white/18 px-3 text-[0.75rem] font-semibold text-white/90">
                    Zobacz
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="admin-op-card landing-help-card admin-op-dash__add rounded-[22px] border p-4">
        <h2 className="mb-3 text-[1rem] font-semibold text-white">Dodaj wolne terminy</h2>
        <AdminQuickAddSlot defaultDate={today} createRangeAction={adminCreatePtSlotRangeAction} />
      </section>

      <section className="admin-op-dash__clients">
        <ClientListSidebar clients={clients} month={month} basePath="/admin/klienci" compact />
      </section>
    </div>
  );
}
