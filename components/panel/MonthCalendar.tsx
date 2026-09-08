'use client';

import { useActionState, useEffect, useMemo, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Lock, Pencil, Trash2 } from 'lucide-react';
import type { LandingCopy } from '@/lib/landing-copy';
import {
  buildMonthCells,
  groupEventsByDate,
  groupSlotsByDate,
  todayLocal,
  type CalendarEventView,
  type PtSlotView,
} from '@/lib/calendar';
import type { CalendarMutationState } from '@/app/(site)/konto/actions';

type Copy = LandingCopy['panel']['calendar'];
type BookingCopy = LandingCopy['panel']['booking'];
type CalendarAction = (
  prev: CalendarMutationState,
  formData: FormData,
) => Promise<CalendarMutationState>;

export type CalendarBookingProps = {
  enabled: boolean;
  slots: PtSlotView[];
  copy: BookingCopy;
  bookAction: CalendarAction;
  cancelAction: CalendarAction;
};

const emptyState: CalendarMutationState = { ok: false };

async function unusedCalendarAction(): Promise<CalendarMutationState> {
  return { ok: false, error: 'forbidden' };
}

function SaveButton({ label, savingLabel }: { label: string; savingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="landing-btn-primary rounded-full px-6 py-2.5 text-sm font-semibold text-white disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? savingLabel : label}
    </button>
  );
}

function DeleteButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70 px-3 py-1.5 text-[0.75rem] font-semibold text-[#5a3d3d] hover:bg-white disabled:opacity-60"
    >
      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden />
      {label}
    </button>
  );
}

export default function MonthCalendar({
  year,
  month,
  events,
  copy,
  saveLabels,
  mode,
  prevHref,
  nextHref,
  extraFields,
  saveAction,
  deleteAction,
  booking,
}: {
  year: number;
  month: number;
  events: CalendarEventView[];
  copy: Copy;
  saveLabels: { save: string; saving: string };
  mode: 'client' | 'admin';
  prevHref: string;
  nextHref: string;
  extraFields?: Record<string, string>;
  saveAction?: CalendarAction;
  deleteAction?: CalendarAction;
  booking?: CalendarBookingProps;
}) {
  const router = useRouter();
  const today = todayLocal();
  const cells = useMemo(() => buildMonthCells(year, month), [year, month]);
  const byDate = useMemo(() => groupEventsByDate(events), [events]);
  const slotsByDate = useMemo(
    () => groupSlotsByDate(booking?.enabled ? booking.slots : []),
    [booking?.enabled, booking?.slots],
  );
  const defaultSelected = cells.some((cell) => cell.date === today) ? today : (cells.find((cell) => cell.date)?.date ?? today);

  const [selectedDate, setSelectedDate] = useState(defaultSelected);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');
  const canManageEvents = mode === 'admin';
  const [saveState, formAction] = useActionState(saveAction ?? unusedCalendarAction, emptyState);
  const [deleteState, deleteFormAction] = useActionState(deleteAction ?? unusedCalendarAction, emptyState);
  const [bookState, bookFormAction] = useActionState(booking?.bookAction ?? unusedCalendarAction, emptyState);
  const [cancelBookState, cancelBookFormAction] = useActionState(booking?.cancelAction ?? unusedCalendarAction, emptyState);

  const selectedEvents = byDate[selectedDate] ?? [];
  const selectedSlots = slotsByDate[selectedDate] ?? [];
  const bookingCopy = booking?.copy;
  const canEditSource = mode === 'admin' ? 'admin' : 'client';

  useEffect(() => {
    setSelectedDate(defaultSelected);
    setEditingId(null);
    setTitle('');
    setTime('');
    setNotes('');
  }, [defaultSelected]);

  useEffect(() => {
    if (saveState.ok && saveState.at) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: copy.saved } }));
      setEditingId(null);
      setTitle('');
      setTime('');
      setNotes('');
      router.refresh();
    } else if (saveState.error === 'missing') {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: copy.missing } }));
    }
  }, [saveState.ok, saveState.at, saveState.error, copy.saved, copy.missing, router]);

  useEffect(() => {
    if (deleteState.ok && deleteState.at) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: copy.deleted } }));
      setEditingId(null);
      setTitle('');
      setTime('');
      setNotes('');
      router.refresh();
    }
  }, [deleteState.ok, deleteState.at, copy.deleted, router]);

  useEffect(() => {
    if (!bookingCopy) return;
    if (bookState.ok && bookState.at) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: bookingCopy.bookedOk } }));
      router.refresh();
      return;
    }
    const bookErrors: Record<string, string> = {
      taken: bookingCopy.alreadyBooked,
      past: bookingCopy.pastSlot,
      forbidden: bookingCopy.forbidden,
    };
    if (bookState.error && bookErrors[bookState.error]) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: bookErrors[bookState.error] } }));
    }
  }, [bookState.ok, bookState.at, bookState.error, bookingCopy, router]);

  useEffect(() => {
    if (!bookingCopy) return;
    if (cancelBookState.ok && cancelBookState.at) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: bookingCopy.cancelled } }));
      router.refresh();
    } else if (cancelBookState.error === 'too_late') {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: bookingCopy.tooLate } }));
    } else if (cancelBookState.error === 'forbidden') {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: bookingCopy.forbidden } }));
    }
  }, [cancelBookState.ok, cancelBookState.at, cancelBookState.error, bookingCopy, router]);

  function selectDay(date: string) {
    setSelectedDate(date);
    setEditingId(null);
    setTitle('');
    setTime('');
    setNotes('');
  }

  function startEdit(event: CalendarEventView) {
    if (event.source !== canEditSource) return;
    setSelectedDate(event.date);
    setEditingId(event.id);
    setTitle(event.title);
    setTime(event.time ?? '');
    setNotes(event.notes ?? '');
  }

  function cancelEdit() {
    setEditingId(null);
    setTitle('');
    setTime('');
    setNotes('');
  }

  function sourceLabel(source: CalendarEventView['source']) {
    if (source === 'admin') return copy.fromCoach;
    return mode === 'admin' ? copy.fromClient : copy.yours;
  }

  function hiddenFields() {
    return extraFields
      ? Object.entries(extraFields).map(([name, value]) => (
          <input key={name} type="hidden" name={name} value={value} />
        ))
      : null;
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[#5a6458]">
            {copy.today}
          </p>
          <h3 className="mt-1 text-[1.2rem] font-semibold tracking-tight text-[#2f312f]">
            {copy.months[month - 1]} {year}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={prevHref}
            className="landing-btn-ghost inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70 text-[#2f312f]"
            aria-label={copy.prev}
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
          </Link>
          <Link
            href={nextHref}
            className="landing-btn-ghost inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70 text-[#2f312f]"
            aria-label={copy.next}
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
          </Link>
        </div>
      </div>

      <div className="landing-calendar landing-calendar--mobile-dots" role="grid" aria-label={`${copy.months[month - 1]} ${year}`}>
        {copy.weekdays.map((day) => (
          <div key={day} className="landing-calendar-weekday" role="columnheader">
            {day}
          </div>
        ))}
        {cells.map((cell, index) => {
          if (!cell.date || !cell.day) {
            return <div key={`empty-${index}`} className="landing-calendar-day landing-calendar-day--empty" />;
          }
          const dayEvents = byDate[cell.date] ?? [];
          const daySlots = slotsByDate[cell.date] ?? [];
          const chips = [
            ...dayEvents.map((event) => ({
              id: event.id,
              label: `${event.time ? `${event.time} ` : ''}${event.title}`,
              tone: event.source,
            })),
            ...daySlots.map((slot) => ({
              id: slot.id,
              label: `${slot.time} ${bookingCopy?.available ?? ''}`.trim(),
              tone: 'available' as const,
            })),
          ];
          const selected = cell.date === selectedDate;
          const isToday = cell.date === today;
          return (
            <button
              key={cell.date}
              type="button"
              role="gridcell"
              aria-selected={selected}
              onClick={() => selectDay(cell.date!)}
              className={`landing-calendar-day ${isToday ? 'landing-calendar-day--today' : ''} ${selected ? 'landing-calendar-day--selected' : ''}`}
            >
              <span className="landing-calendar-daynum">{cell.day}</span>
              <span className="landing-calendar-chips">
                {chips.slice(0, 2).map((chip) => (
                  <span
                    key={chip.id}
                    className={`landing-calendar-chip landing-calendar-chip--${chip.tone}`}
                  >
                    {chip.label}
                  </span>
                ))}
                {chips.length > 2 ? (
                  <span className="landing-calendar-more">+{chips.length - 2}</span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-[18px] border border-[rgba(55,58,54,0.12)] bg-white/55 p-4 sm:p-5">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#5a6458]">
          {selectedDate}
        </p>

        {selectedEvents.length === 0 && selectedSlots.length === 0 ? (
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4a4e4a]">
            {mode === 'client' ? (bookingCopy?.emptySlots ?? copy.emptyDay) : copy.emptyDay}
          </p>
        ) : (
          <ul className="mt-3 space-y-2.5">
            {selectedSlots.map((slot) => (
              <li
                key={slot.id}
                className="rounded-[16px] border border-[rgba(90,110,85,0.22)] bg-[rgba(120,140,110,0.1)] px-4 py-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">
                      {slot.time} · {bookingCopy?.available}
                    </p>
                    <p className="mt-1 text-[0.975rem] font-semibold text-[#2f312f]">
                      {bookingCopy?.title}
                    </p>
                  </div>
                  {booking?.enabled ? (
                    <form action={bookFormAction}>
                      <input type="hidden" name="id" value={slot.id} />
                      <SaveButton label={bookingCopy?.book ?? ''} savingLabel={bookingCopy?.booking ?? ''} />
                    </form>
                  ) : null}
                </div>
              </li>
            ))}
            {selectedEvents.map((event) => {
              const locked = event.source !== canEditSource;
              const canCancelBooking = Boolean(booking?.enabled && event.ptSlotId && mode === 'client');
              return (
                <li
                  key={event.id}
                  className={`rounded-[16px] border px-4 py-3 ${
                    event.source === 'admin'
                      ? 'border-[rgba(63,66,62,0.22)] bg-[rgba(63,66,62,0.08)]'
                      : 'border-[rgba(55,58,54,0.12)] bg-white/70'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">
                        {sourceLabel(event.source)}
                        {event.time ? ` · ${event.time}` : ''}
                      </p>
                      <p className="mt-1 text-[0.975rem] font-semibold text-[#2f312f]">{event.title}</p>
                      {event.notes ? (
                        <p className="mt-1 text-[0.875rem] leading-relaxed text-[#4a4e4a]">{event.notes}</p>
                      ) : null}
                      {locked && !canCancelBooking ? (
                        <p className="mt-2 flex items-center gap-1.5 text-[0.8125rem] text-[#5a6458]">
                          <Lock className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden />
                          {event.source === 'admin' ? copy.lockedHint : copy.lockedClientHint}
                        </p>
                      ) : null}
                    </div>
                    {canCancelBooking ? (
                      <form
                        action={cancelBookFormAction}
                        onSubmit={(e) => {
                          if (!window.confirm(bookingCopy?.confirmCancel ?? '')) e.preventDefault();
                        }}
                      >
                        <input type="hidden" name="ptSlotId" value={event.ptSlotId} />
                        <DeleteButton label={bookingCopy?.cancelBooking ?? copy.delete} />
                      </form>
                    ) : canManageEvents && !locked ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(event)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(55,58,54,0.16)] bg-white/80 px-3 py-1.5 text-[0.75rem] font-semibold text-[#2f312f]"
                        >
                          <Pencil className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden />
                          {copy.edit}
                        </button>
                        <form
                          action={deleteFormAction}
                          onSubmit={(e) => {
                            if (!window.confirm(copy.confirmDelete)) e.preventDefault();
                          }}
                        >
                          {hiddenFields()}
                          <input type="hidden" name="id" value={event.id} />
                          <DeleteButton label={copy.delete} />
                        </form>
                      </div>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {canManageEvents ? (
        <form action={formAction} className="mt-5 flex flex-col gap-3 border-t border-[rgba(55,58,54,0.1)] pt-5">
          {hiddenFields()}
          {editingId ? <input type="hidden" name="id" value={editingId} /> : null}
          <input type="hidden" name="date" value={selectedDate} />
          <div className="grid gap-3 sm:grid-cols-[1fr_8.5rem]">
            <div>
              <label htmlFor="cal-title" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                {copy.titleLabel}
              </label>
              <input
                id="cal-title"
                name="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={copy.titlePlaceholder}
                required
                className="landing-form-input mt-2 w-full rounded-[16px] px-4 py-3 text-[0.9375rem]"
              />
            </div>
            <div>
              <label htmlFor="cal-time" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                {copy.timeLabel}
              </label>
              <input
                id="cal-time"
                name="time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="landing-form-input mt-2 w-full rounded-[16px] px-4 py-3 text-[0.9375rem]"
              />
            </div>
          </div>
          <div>
            <label htmlFor="cal-notes" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
              {copy.notesLabel}
            </label>
            <textarea
              id="cal-notes"
              name="notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={copy.notesPlaceholder}
              className="landing-form-input mt-2 w-full resize-y rounded-[16px] px-4 py-3 text-[0.9375rem]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <SaveButton
              label={editingId ? saveLabels.save : copy.add}
              savingLabel={saveLabels.saving}
            />
            {editingId ? (
              <button
                type="button"
                onClick={cancelEdit}
                className="landing-btn-ghost rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70 px-5 py-2.5 text-sm font-semibold text-[#2f312f]"
              >
                {copy.cancel}
              </button>
            ) : null}
          </div>
        </form>
        ) : null}
      </div>
    </div>
  );
}
