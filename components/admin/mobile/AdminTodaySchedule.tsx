'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import type { PtSlotView } from '@/lib/calendar';
import type { AdminCalendarMutationState } from '@/lib/admin/actions';
import AdminScheduleItem from '@/components/admin/mobile/AdminScheduleItem';

const emptyState: AdminCalendarMutationState = { ok: false };

function bookerName(slot: PtSlotView) {
  return slot.bookedByName?.trim() || slot.bookedBy || 'Klientka';
}

function DeleteButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="landing-btn-primary min-h-12 w-full rounded-full px-6 text-[0.975rem] font-semibold text-white disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? 'Usuwam…' : 'Usuń wolny termin'}
    </button>
  );
}

export default function AdminTodaySchedule({
  slots,
  bookedCount,
  availableCount,
  deleteAction,
}: {
  slots: PtSlotView[];
  bookedCount: number;
  availableCount: number;
  deleteAction: (
    prev: AdminCalendarMutationState,
    formData: FormData,
  ) => Promise<AdminCalendarMutationState>;
}) {
  const router = useRouter();
  const [selected, setSelected] = useState<PtSlotView | null>(null);
  const [deleteState, deleteFormAction] = useActionState(deleteAction, emptyState);
  const handledDeleteAt = useRef<number | null>(null);

  useEffect(() => {
    if (!selected) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [selected]);

  useEffect(() => {
    if (!deleteState.ok || !deleteState.at || handledDeleteAt.current === deleteState.at) return;
    handledDeleteAt.current = deleteState.at;
    window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Termin usunięty.' } }));
    setSelected(null);
    router.refresh();
  }, [deleteState.ok, deleteState.at, router]);

  return (
    <section className="space-y-3">
      <h2 className="text-[1.05rem] font-semibold text-white">Najbliższe treningi</h2>

      {bookedCount === 0 ? (
        <p className="text-[0.9375rem] leading-relaxed text-white/70">Brak treningów na dziś.</p>
      ) : null}
      {availableCount === 0 ? (
        <p className="text-[0.9375rem] leading-relaxed text-white/70">
          Nie masz dziś dodanych wolnych terminów.
        </p>
      ) : null}

      {slots.length > 0 ? (
        <ul className="space-y-2">
          {slots.map((slot) => (
            <li key={slot.id}>
              <AdminScheduleItem slot={slot} onSelect={setSelected} />
            </li>
          ))}
        </ul>
      ) : null}

      {selected ? (
        <div className="admin-mobile-sheet" role="dialog" aria-modal="true" aria-labelledby="slot-detail-title">
          <button
            type="button"
            className="admin-mobile-sheet__backdrop"
            aria-label="Zamknij"
            onClick={() => setSelected(null)}
          />
          <div className="admin-mobile-sheet__panel">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/25" aria-hidden />
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-white/65">
                  {selected.time}
                </p>
                <h2 id="slot-detail-title" className="mt-1 text-[1.2rem] font-semibold text-white">
                  {selected.status === 'booked' ? bookerName(selected) : 'Wolny termin'}
                </h2>
                <p className="mt-1 text-[0.9375rem] text-white/75">
                  {selected.status === 'booked' ? 'Trening personalny' : 'Termin czeka na rezerwację.'}
                </p>
                {selected.status === 'booked' && selected.bookedBy ? (
                  <p className="mt-1 break-all text-[0.8125rem] text-white/55">{selected.bookedBy}</p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/16 bg-white/8 text-white"
                aria-label="Zamknij"
              >
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>

            {selected.status === 'available' ? (
              <form
                action={deleteFormAction}
                className="mt-5"
                onSubmit={(event) => {
                  if (!window.confirm('Usunąć ten wolny termin?')) event.preventDefault();
                }}
              >
                <input type="hidden" name="id" value={selected.id} />
                <DeleteButton />
              </form>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
