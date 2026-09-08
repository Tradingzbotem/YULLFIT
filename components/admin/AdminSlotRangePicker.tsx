'use client';

import { useMemo } from 'react';
import {
  buildAvailabilityTimes,
  polishSlotNoun,
  PT_SLOT_INTERVALS,
  type PtSlotDuration,
} from '@/lib/admin/availability-range';

const styles = {
  dark: {
    label: 'landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em] !text-white/70',
    preview: 'text-[0.8125rem] leading-relaxed text-white/75',
    error: 'text-[0.8125rem] leading-relaxed text-[#f0c9b0]',
    chip: (active: boolean) =>
      active ? 'border-white/35 bg-white/18 text-white' : 'border-white/14 bg-white/6 text-white/80',
  },
  light: {
    label: 'landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]',
    preview: 'text-[0.8125rem] leading-relaxed text-[#5a6458]',
    error: 'text-[0.8125rem] leading-relaxed text-[#8a4f3a]',
    chip: (active: boolean) =>
      active
        ? 'border-[rgba(55,58,54,0.28)] bg-[rgba(55,58,54,0.12)] text-[#2f312f]'
        : 'border-[rgba(55,58,54,0.14)] bg-white/70 text-[#5a6458]',
  },
} as const;

export default function AdminSlotRangePicker({
  variant,
  idPrefix,
  from,
  to,
  duration,
  onFromChange,
  onToChange,
  onDurationChange,
}: {
  variant: 'dark' | 'light';
  idPrefix: string;
  from: string;
  to: string;
  duration: PtSlotDuration;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  onDurationChange: (value: PtSlotDuration) => void;
}) {
  const theme = styles[variant];
  const preview = useMemo(() => buildAvailabilityTimes(from, to, duration), [from, to, duration]);

  return (
    <div className="space-y-3">
      <input type="hidden" name="from" value={from} />
      <input type="hidden" name="to" value={to} />
      <input type="hidden" name="duration" value={duration} />

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor={`${idPrefix}-from`} className={theme.label}>
            Od
          </label>
          <input
            id={`${idPrefix}-from`}
            type="time"
            required
            value={from}
            onChange={(event) => onFromChange(event.target.value)}
            className="landing-form-input mt-1.5 min-h-12 w-full rounded-[14px] px-3 text-base sm:text-[0.9375rem]"
          />
        </div>
        <div>
          <label htmlFor={`${idPrefix}-to`} className={theme.label}>
            Do
          </label>
          <input
            id={`${idPrefix}-to`}
            type="time"
            required
            value={to}
            onChange={(event) => onToChange(event.target.value)}
            className="landing-form-input mt-1.5 min-h-12 w-full rounded-[14px] px-3 text-base sm:text-[0.9375rem]"
          />
        </div>
      </div>

      <div>
        <p className={theme.label}>Co ile</p>
        <div className="mt-1.5 grid grid-cols-2 gap-1.5">
          {PT_SLOT_INTERVALS.map((interval) => {
            const selected = duration === interval.value;
            return (
              <button
                key={interval.value}
                type="button"
                onClick={() => onDurationChange(interval.value)}
                className={`min-h-11 rounded-[14px] border px-3 text-[0.8125rem] font-semibold ${theme.chip(selected)}`}
              >
                {interval.label}
              </button>
            );
          })}
        </div>
      </div>

      {preview.ok ? (
        <p className={theme.preview}>
          Powstanie {preview.times.length} {polishSlotNoun(preview.times.length)}: {preview.times.join(' · ')}
        </p>
      ) : (
        <p className={theme.error}>
          {preview.error === 'range'
            ? 'Godzina „Do” musi być później niż „Od”.'
            : preview.error === 'duration'
              ? 'Wybrany interwał nie mieści się w tym zakresie.'
              : 'Uzupełnij godziny.'}
        </p>
      )}
    </div>
  );
}
