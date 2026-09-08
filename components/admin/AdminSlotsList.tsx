'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import type { PtSlotView } from '@/lib/calendar';
import type { AdminCalendarMutationState } from '@/lib/admin/actions';
import { adminHref } from '@/lib/admin/paths';
import { formatPolishDayLabel } from '@/lib/admin/availability-range';

const emptyState: AdminCalendarMutationState = { ok: false };

function bookerName(slot: PtSlotView) {
  return slot.bookedByName?.trim() || slot.bookedBy || '—';
}

function statusLabel(status: PtSlotView['status']) {
  return status === 'booked' ? 'Zarezerwowany' : 'Wolny';
}

function DeleteButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70 px-3 py-1.5 text-[0.75rem] font-semibold text-[#5a3d3d] hover:bg-white disabled:opacity-60"
    >
      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden />
      {pending ? 'Usuwam…' : 'Usuń'}
    </button>
  );
}

export default function AdminSlotsList({
  slots,
  deleteAction,
}: {
  slots: PtSlotView[];
  deleteAction: (
    prev: AdminCalendarMutationState,
    formData: FormData,
  ) => Promise<AdminCalendarMutationState>;
}) {
  const router = useRouter();
  const [deleteState, deleteFormAction] = useActionState(deleteAction, emptyState);
  const handledAt = useRef<number | null>(null);
  const rows = [...slots].sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));

  useEffect(() => {
    if (!deleteState.at || handledAt.current === deleteState.at) return;
    handledAt.current = deleteState.at;
    if (deleteState.ok) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Termin usunięty.' } }));
      router.refresh();
      return;
    }
    if (deleteState.error === 'booked') {
      window.dispatchEvent(
        new CustomEvent('toast', { detail: { message: 'Nie można usunąć zarezerwowanego terminu.' } }),
      );
    }
  }, [deleteState.ok, deleteState.at, deleteState.error, router]);

  if (rows.length === 0) {
    return <p className="text-[0.9375rem] leading-relaxed text-[#4a4e4a]">Brak terminów w tym miesiącu.</p>;
  }

  return (
    <ul className="divide-y divide-[rgba(55,58,54,0.1)]">
      {rows.map((slot) => {
        const booked = slot.status === 'booked';
        return (
          <li key={slot.id} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-2.5">
            <div className="min-w-0">
              <p className="text-[0.9375rem] font-semibold text-[#2f312f]">
                {formatPolishDayLabel(slot.date)}
                <span className="tabular-nums text-[#5a6458]"> · {slot.time}</span>
              </p>
              <p className="mt-0.5 truncate text-[0.8125rem] text-[#5a6458]">
                {booked && slot.bookedBy ? (
                  <Link
                    href={adminHref('/admin/klienci', { client: slot.bookedBy })}
                    className="font-medium underline-offset-2 hover:underline"
                  >
                    {bookerName(slot)}
                  </Link>
                ) : booked ? (
                  bookerName(slot)
                ) : (
                  'Do rezerwacji'
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.06em] ${
                  booked
                    ? 'bg-[rgba(180,140,110,0.18)] text-[#6a4c3b]'
                    : 'bg-[rgba(120,140,110,0.16)] text-[#3f4a3c]'
                }`}
              >
                {statusLabel(slot.status)}
              </span>
              {booked ? null : (
                <form
                  action={deleteFormAction}
                  onSubmit={(event) => {
                    if (!window.confirm('Usunąć ten wolny termin?')) event.preventDefault();
                  }}
                >
                  <input type="hidden" name="id" value={slot.id} />
                  <DeleteButton />
                </form>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
