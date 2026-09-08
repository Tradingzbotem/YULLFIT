'use client';

import { useActionState, useEffect, useMemo, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Plus, Trash2, Undo2, X } from 'lucide-react';
import type { LandingCopy } from '@/lib/landing-copy';
import {
  buildMonthCells,
  groupSlotsByDate,
  todayLocal,
  type PtSlotView,
} from '@/lib/calendar';
import type { AdminCalendarMutationState, AdminSlotRangeMutationState } from '@/lib/admin/actions';
import { adminHref } from '@/lib/admin/paths';
import {
  buildAvailabilityTimes,
  formatAddSlotsLabel,
  formatCreatedSlotsMessage,
  formatPolishDayLabel,
  type PtSlotDuration,
} from '@/lib/admin/availability-range';
import AdminSlotRangePicker from '@/components/admin/AdminSlotRangePicker';

const SHOW_BOOKERS_KEY = 'yullfit-admin-show-slot-bookers';

function bookerName(slot: PtSlotView) {
  return slot.bookedByName?.trim() || slot.bookedBy || '';
}

function shortBookerName(slot: PtSlotView) {
  const name = bookerName(slot);
  if (!name) return '';
  if (name.includes('@')) return name.split('@')[0] || name;
  return name.split(/\s+/)[0] || name;
}

type Copy = LandingCopy['panel'];
type SlotAction = (
  prev: AdminCalendarMutationState,
  formData: FormData,
) => Promise<AdminCalendarMutationState>;
type RangeAction = (
  prev: AdminSlotRangeMutationState,
  formData: FormData,
) => Promise<AdminSlotRangeMutationState>;

const emptyState: AdminCalendarMutationState = { ok: false };
const emptyRangeState: AdminSlotRangeMutationState = { ok: false };

function SubmitButton({
  label,
  savingLabel,
  disabled,
}: {
  label: string;
  savingLabel: string;
  disabled?: boolean;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending || disabled}
      className="landing-btn-primary rounded-full px-6 py-2.5 text-sm font-semibold text-white disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? savingLabel : label}
    </button>
  );
}

function GhostButton({ label, icon: Icon }: { label: string; icon: typeof Trash2 }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70 px-3 py-1.5 text-[0.75rem] font-semibold text-[#5a3d3d] hover:bg-white disabled:opacity-60"
    >
      <Icon className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden />
      {label}
    </button>
  );
}

export default function PtAvailabilityCalendar({
  year,
  month,
  slots,
  copy,
  prevHref,
  nextHref,
  createRangeAction,
  deleteAction,
  deleteAvailableOnDateAction,
  releaseAction,
}: {
  year: number;
  month: number;
  slots: PtSlotView[];
  copy: Copy;
  prevHref: string;
  nextHref: string;
  createRangeAction: RangeAction;
  deleteAction: SlotAction;
  deleteAvailableOnDateAction: SlotAction;
  releaseAction: SlotAction;
}) {
  const router = useRouter();
  const today = todayLocal();
  const cells = useMemo(() => buildMonthCells(year, month), [year, month]);
  const byDate = useMemo(() => groupSlotsByDate(slots), [slots]);

  const [openDate, setOpenDate] = useState<string | null>(null);
  const [from, setFrom] = useState('09:00');
  const [to, setTo] = useState('13:00');
  const [duration, setDuration] = useState<PtSlotDuration>(60);
  const [showBookers, setShowBookers] = useState(true);
  const [createState, createFormAction] = useActionState(createRangeAction, emptyRangeState);
  const [deleteState, deleteFormAction] = useActionState(deleteAction, emptyState);
  const [deleteAvailableState, deleteAvailableFormAction] = useActionState(deleteAvailableOnDateAction, emptyState);
  const [releaseState, releaseFormAction] = useActionState(releaseAction, emptyState);
  const handledCreateAt = useRef<number | null>(null);

  const selectedSlots = openDate ? (byDate[openDate] ?? []) : [];
  const availableOnSelectedDay = selectedSlots.filter((slot) => slot.status === 'available');
  const preview = useMemo(() => buildAvailabilityTimes(from, to, duration), [from, to, duration]);
  const bookedThisMonth = useMemo(
    () => slots.filter((slot) => slot.status === 'booked').sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time)),
    [slots],
  );
  const booking = copy.booking;

  useEffect(() => {
    try {
      if (window.localStorage.getItem(SHOW_BOOKERS_KEY) === '0') setShowBookers(false);
    } catch {
      /* ignore */
    }
  }, []);

  function toggleShowBookers() {
    setShowBookers((current) => {
      const next = !current;
      try {
        window.localStorage.setItem(SHOW_BOOKERS_KEY, next ? '1' : '0');
      } catch {
        /* ignore */
      }
      return next;
    });
  }

  useEffect(() => {
    setOpenDate(null);
  }, [year, month]);

  useEffect(() => {
    if (!openDate) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpenDate(null);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openDate]);

  useEffect(() => {
    if (!createState.at || handledCreateAt.current === createState.at) return;
    handledCreateAt.current = createState.at;
    if (createState.ok) {
      window.dispatchEvent(
        new CustomEvent('toast', { detail: { message: formatCreatedSlotsMessage(createState.created ?? 0) } }),
      );
      router.refresh();
      return;
    }
    if (createState.message) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: createState.message } }));
    }
  }, [createState.ok, createState.at, createState.created, createState.message, router]);

  useEffect(() => {
    if (deleteState.ok && deleteState.at) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: booking.slotDeleted } }));
      router.refresh();
    } else if (deleteState.error === 'booked' && deleteState.at) {
      window.dispatchEvent(
        new CustomEvent('toast', { detail: { message: 'Nie można usunąć zarezerwowanego terminu.' } }),
      );
    }
  }, [deleteState.ok, deleteState.at, deleteState.error, booking.slotDeleted, router]);

  useEffect(() => {
    if (deleteAvailableState.ok && deleteAvailableState.at) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Usunięto wolne terminy.' } }));
      router.refresh();
    }
  }, [deleteAvailableState.ok, deleteAvailableState.at, router]);

  useEffect(() => {
    if (releaseState.ok && releaseState.at) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: booking.cancelled } }));
      router.refresh();
    }
  }, [releaseState.ok, releaseState.at, booking.cancelled, router]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div>
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[#5a6458]">
            {copy.calendar.today}
          </p>
          <h3 className="mt-1 text-[1.2rem] font-semibold tracking-tight text-[#2f312f]">
            {copy.calendar.months[month - 1]} {year}
          </h3>
          {bookedThisMonth.length > 0 ? (
            <p className="mt-1 text-[0.8125rem] text-[#5a6458]">
              {bookedThisMonth.length} {bookedThisMonth.length === 1 ? 'zaakceptowany termin' : 'zaakceptowane terminy'}
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70 px-3 py-2 text-[0.75rem] font-semibold text-[#2f312f] sm:w-auto">
            <input
              type="checkbox"
              checked={showBookers}
              onChange={toggleShowBookers}
              className="h-3.5 w-3.5 accent-[#3f423e]"
            />
            Pokaż kto zaakceptował termin
          </label>
          <Link
            href={prevHref}
            className="landing-btn-ghost inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70 text-[#2f312f]"
            aria-label={copy.calendar.prev}
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
          </Link>
          <Link
            href={nextHref}
            className="landing-btn-ghost inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70 text-[#2f312f]"
            aria-label={copy.calendar.next}
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
          </Link>
        </div>
      </div>

      <div className="landing-calendar-shell">
      <div className="landing-calendar landing-calendar--admin landing-calendar--mobile-dots" role="grid" aria-label={`${copy.calendar.months[month - 1]} ${year}`}>
        {copy.calendar.weekdays.map((day) => (
          <div key={day} className="landing-calendar-weekday" role="columnheader">
            {day}
          </div>
        ))}
        {cells.map((cell, index) => {
          if (!cell.date || !cell.day) {
            return <div key={`empty-${index}`} className="landing-calendar-day landing-calendar-day--empty" />;
          }
          const daySlots = byDate[cell.date] ?? [];
          const selected = cell.date === openDate;
          const isToday = cell.date === today;
          return (
            <button
              key={cell.date}
              type="button"
              role="gridcell"
              aria-selected={selected}
              aria-haspopup="dialog"
              onClick={() => {
                setOpenDate((current) => (current === cell.date ? null : cell.date!));
              }}
              className={`landing-calendar-day ${isToday ? 'landing-calendar-day--today' : ''} ${selected ? 'landing-calendar-day--selected' : ''}`}
            >
              <span className="landing-calendar-daynum">{cell.day}</span>
              <span className="landing-calendar-chips">
                {daySlots.length === 0 ? (
                  <span className="landing-calendar-add">
                    <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
                    <span className="landing-calendar-add__label">Dodaj</span>
                  </span>
                ) : (
                  <>
                    {daySlots.slice(0, 2).map((slot) => (
                      <span
                        key={slot.id}
                        className={`landing-calendar-chip landing-calendar-chip--${slot.status === 'booked' ? 'booked' : 'available'}`}
                      >
                        {slot.time}{' '}
                        {slot.status === 'booked'
                          ? showBookers && bookerName(slot)
                            ? shortBookerName(slot)
                            : booking.booked
                          : booking.available}
                      </span>
                    ))}
                    {daySlots.length > 2 ? (
                      <span className="landing-calendar-more">+{daySlots.length - 2}</span>
                    ) : null}
                  </>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {openDate ? (
        <div className="landing-calendar-day-overlay" role="dialog" aria-modal="true" aria-labelledby="cal-day-title">
          <button
            type="button"
            className="landing-calendar-day-overlay__backdrop"
            aria-label="Zamknij"
            onClick={() => setOpenDate(null)}
          />
          <div className="landing-calendar-day-overlay__panel">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p id="cal-day-title" className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#5a6458]">
                  {formatPolishDayLabel(openDate)}
                </p>
                <p className="mt-1 text-[0.9375rem] font-semibold text-[#2f312f]">Dodaj wolne terminy</p>
              </div>
              <button
                type="button"
                onClick={() => setOpenDate(null)}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[rgba(55,58,54,0.16)] bg-white/80 text-[#2f312f]"
                aria-label="Zamknij"
              >
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>

            <form action={createFormAction} className="mt-4 flex flex-col gap-3">
              <input type="hidden" name="date" value={openDate} />
              <AdminSlotRangePicker
                variant="light"
                idPrefix="cal-slot"
                from={from}
                to={to}
                duration={duration}
                onFromChange={setFrom}
                onToChange={setTo}
                onDurationChange={setDuration}
              />
              {createState.error && createState.message ? (
                <p className="rounded-[14px] border border-[rgba(180,120,90,0.28)] bg-[rgba(180,140,110,0.12)] px-3 py-2 text-[0.8125rem] leading-relaxed text-[#6a4c3b]">
                  {createState.message}
                </p>
              ) : null}
              <div>
                <SubmitButton
                  label={formatAddSlotsLabel(preview.ok ? preview.times.length : 1)}
                  savingLabel={copy.saving}
                  disabled={!preview.ok}
                />
              </div>
            </form>

            <div className="mt-5 border-t border-[rgba(55,58,54,0.1)] pt-5">
              {selectedSlots.length === 0 ? (
                <p className="text-[0.9375rem] leading-relaxed text-[#4a4e4a]">{booking.emptySlots}</p>
              ) : (
                <ul className="space-y-2.5">
                  {selectedSlots.map((slot) => (
                    <li
                      key={slot.id}
                      className={`rounded-[16px] border px-4 py-3 ${
                        slot.status === 'booked'
                          ? 'border-[rgba(140,110,85,0.28)] bg-[rgba(180,140,110,0.12)]'
                          : 'border-[rgba(90,110,85,0.22)] bg-[rgba(120,140,110,0.1)]'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">
                            {slot.time} · {slot.status === 'booked' ? booking.booked : booking.available}
                          </p>
                          {slot.status === 'booked' ? (
                            <div className="mt-1">
                              <p className="text-[0.9375rem] font-semibold text-[#2f312f]">
                                {booking.bookedBy}:{' '}
                                {slot.bookedBy ? (
                                  <Link
                                    href={adminHref('/admin/klienci', { client: slot.bookedBy })}
                                    className="underline decoration-[rgba(55,58,54,0.28)] underline-offset-2 hover:text-[#1f211f]"
                                  >
                                    {bookerName(slot)}
                                  </Link>
                                ) : (
                                  bookerName(slot) || '—'
                                )}
                              </p>
                              {slot.bookedBy && slot.bookedByName && slot.bookedByName !== slot.bookedBy ? (
                                <p className="mt-0.5 text-[0.75rem] text-[#5a6458]">{slot.bookedBy}</p>
                              ) : null}
                            </div>
                          ) : (
                            <p className="mt-1 text-[0.9375rem] font-semibold text-[#2f312f]">{copy.booking.title}</p>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          {slot.status === 'booked' ? (
                            <form
                              action={releaseFormAction}
                              onSubmit={(event) => {
                                if (!window.confirm(booking.confirmRelease)) event.preventDefault();
                              }}
                            >
                              <input type="hidden" name="id" value={slot.id} />
                              <GhostButton label={booking.release} icon={Undo2} />
                            </form>
                          ) : (
                            <form
                              action={deleteFormAction}
                              onSubmit={(event) => {
                                if (!window.confirm(booking.confirmDeleteSlot)) event.preventDefault();
                              }}
                            >
                              <input type="hidden" name="id" value={slot.id} />
                              <GhostButton label={copy.calendar.delete} icon={Trash2} />
                            </form>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {availableOnSelectedDay.length > 0 ? (
                <form
                  action={deleteAvailableFormAction}
                  className="mt-3"
                  onSubmit={(event) => {
                    if (
                      !window.confirm(
                        'Usunąć wszystkie wolne terminy z tego dnia? Zarezerwowane treningi zostaną bez zmian.',
                      )
                    ) {
                      event.preventDefault();
                    }
                  }}
                >
                  <input type="hidden" name="date" value={openDate} />
                  <GhostButton label="Usuń wolne z tego dnia" icon={Trash2} />
                </form>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
      </div>

      {showBookers ? (
        <div className="rounded-[18px] border border-[rgba(55,58,54,0.12)] bg-white/55 p-4 sm:p-5">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#5a6458]">
            Kto zaakceptował termin
          </p>
          {bookedThisMonth.length === 0 ? (
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4a4e4a]">
              W tym miesiącu nikt jeszcze nie zarezerwował treningu.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {bookedThisMonth.map((slot) => (
                <li key={slot.id}>
                  <button
                    type="button"
                    onClick={() => setOpenDate(slot.date)}
                    className="flex w-full flex-wrap items-baseline justify-between gap-2 rounded-[14px] border border-[rgba(140,110,85,0.22)] bg-[rgba(180,140,110,0.1)] px-3 py-2.5 text-left hover:bg-[rgba(180,140,110,0.16)]"
                  >
                    <span className="text-[0.9375rem] font-semibold text-[#2f312f]">
                      {bookerName(slot) || '—'}
                    </span>
                    <span className="text-[0.8125rem] text-[#5a6458]">
                      {slot.date} · {slot.time}
                      {slot.bookedBy && bookerName(slot) !== slot.bookedBy ? ` · ${slot.bookedBy}` : ''}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
