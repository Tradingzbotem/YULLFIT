'use client';

import { useActionState, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import { buildAvailabilityTimes, formatCreatedSlotsMessage, type PtSlotDuration } from '@/lib/admin/availability-range';
import type { AdminSlotRangeMutationState } from '@/lib/admin/actions';
import AdminSlotRangePicker from '@/components/admin/AdminSlotRangePicker';

const emptyState: AdminSlotRangeMutationState = { ok: false };

function SubmitButton({ disabled }: { disabled?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending || disabled}
      className="landing-btn-primary mt-1 min-h-12 w-full rounded-full px-6 text-[0.975rem] font-semibold text-white disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? 'Dodaję…' : 'Dodaj terminy'}
    </button>
  );
}

export default function AddAvailabilitySheet({
  open,
  onClose,
  defaultDate,
  createRangeAction,
}: {
  open: boolean;
  onClose: () => void;
  defaultDate: string;
  createRangeAction: (
    prev: AdminSlotRangeMutationState,
    formData: FormData,
  ) => Promise<AdminSlotRangeMutationState>;
}) {
  const router = useRouter();
  const [date, setDate] = useState(defaultDate);
  const [from, setFrom] = useState('09:00');
  const [to, setTo] = useState('13:00');
  const [duration, setDuration] = useState<PtSlotDuration>(60);
  const [state, formAction] = useActionState(createRangeAction, emptyState);
  const handledAt = useRef<number | null>(null);

  useEffect(() => {
    if (open) setDate(defaultDate);
  }, [open, defaultDate]);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    html.classList.add('admin-sheet-open');
    document.body.classList.add('admin-sheet-open');
    html.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      html.classList.remove('admin-sheet-open');
      document.body.classList.remove('admin-sheet-open');
      html.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!state.ok || !state.at || handledAt.current === state.at) return;
    handledAt.current = state.at;
    window.dispatchEvent(
      new CustomEvent('toast', {
        detail: { message: formatCreatedSlotsMessage(state.created ?? 0) },
      }),
    );
    onClose();
    router.refresh();
  }, [state.ok, state.at, state.created, onClose, router]);

  const preview = useMemo(() => buildAvailabilityTimes(from, to, duration), [from, to, duration]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div className="admin-mobile-sheet" role="dialog" aria-modal="true" aria-labelledby="add-slots-title">
      <button type="button" className="admin-mobile-sheet__backdrop" aria-label="Zamknij" onClick={onClose} />
      <div className="admin-mobile-sheet__panel admin-mobile-sheet__panel--form">
        <div className="admin-mobile-sheet__header">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/25" aria-hidden />
          <div className="flex items-start justify-between gap-3">
            <h2 id="add-slots-title" className="text-[1.2rem] font-semibold text-white">
              Dodaj wolne terminy
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/16 bg-white/8 text-white"
              aria-label="Zamknij"
            >
              <X className="h-5 w-5" strokeWidth={1.8} />
            </button>
          </div>
        </div>

        <form action={formAction} className="admin-mobile-sheet__form">
          <div className="admin-mobile-sheet__scroll">
            <div>
              <label htmlFor="admin-slot-date" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em] !text-white/70">
                Data
              </label>
              <input
                id="admin-slot-date"
                name="date"
                type="date"
                required
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="landing-form-input mt-2 min-h-12 w-full rounded-[16px] px-4 text-[1rem]"
              />
            </div>

            <AdminSlotRangePicker
              variant="dark"
              idPrefix="admin-slot"
              from={from}
              to={to}
              duration={duration}
              onFromChange={setFrom}
              onToChange={setTo}
              onDurationChange={setDuration}
            />

            {state.error && state.message ? (
              <p className="rounded-[14px] border border-[rgba(180,120,90,0.35)] bg-[rgba(140,80,50,0.22)] px-3 py-2.5 text-[0.8125rem] leading-relaxed text-[#f3d6c4]">
                {state.message}
              </p>
            ) : null}
          </div>

          <div className="admin-mobile-sheet__footer">
            <SubmitButton disabled={!preview.ok} />
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
}
