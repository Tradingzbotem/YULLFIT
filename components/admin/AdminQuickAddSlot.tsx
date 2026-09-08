'use client';

import { useActionState, useEffect, useMemo, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import {
  buildAvailabilityTimes,
  formatAddSlotsLabel,
  formatCreatedSlotsMessage,
  type PtSlotDuration,
} from '@/lib/admin/availability-range';
import type { AdminSlotRangeMutationState } from '@/lib/admin/actions';
import AdminSlotRangePicker from '@/components/admin/AdminSlotRangePicker';

const emptyState: AdminSlotRangeMutationState = { ok: false };

function SubmitButton({ label, disabled }: { label: string; disabled?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending || disabled}
      className="landing-btn-primary min-h-12 w-full rounded-full px-5 text-[0.875rem] font-semibold text-white disabled:cursor-wait disabled:opacity-70 sm:w-auto"
    >
      {pending ? 'Dodaję…' : label}
    </button>
  );
}

export default function AdminQuickAddSlot({
  defaultDate,
  createRangeAction,
}: {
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
  const preview = useMemo(() => buildAvailabilityTimes(from, to, duration), [from, to, duration]);

  useEffect(() => {
    setDate(defaultDate);
  }, [defaultDate]);

  useEffect(() => {
    if (!state.ok || !state.at || handledAt.current === state.at) return;
    handledAt.current = state.at;
    window.dispatchEvent(
      new CustomEvent('toast', { detail: { message: formatCreatedSlotsMessage(state.created ?? 0) } }),
    );
    router.refresh();
  }, [state.ok, state.at, state.created, router]);

  return (
    <form action={formAction} className="space-y-3">
      <div>
        <label htmlFor="quick-slot-date" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em] !text-white/70">
          Data
        </label>
        <input
          id="quick-slot-date"
          name="date"
          type="date"
          required
          value={date}
          onChange={(event) => setDate(event.target.value)}
          className="landing-form-input mt-1.5 min-h-12 w-full max-w-xs rounded-[14px] px-3 text-base sm:text-[0.9375rem]"
        />
      </div>

      <AdminSlotRangePicker
        variant="dark"
        idPrefix="quick-slot"
        from={from}
        to={to}
        duration={duration}
        onFromChange={setFrom}
        onToChange={setTo}
        onDurationChange={setDuration}
      />

      {state.error && state.message ? (
        <p className="rounded-[14px] border border-[rgba(180,120,90,0.35)] bg-[rgba(140,80,50,0.22)] px-3 py-2 text-[0.8125rem] leading-relaxed text-[#f3d6c4]">
          {state.message}
        </p>
      ) : null}

      <SubmitButton label={formatAddSlotsLabel(preview.ok ? preview.times.length : 1)} disabled={!preview.ok} />
    </form>
  );
}
