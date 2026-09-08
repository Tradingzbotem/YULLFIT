'use client';

import { useActionState, useEffect, useMemo, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Pencil, Trash2 } from 'lucide-react';
import type { LandingCopy } from '@/lib/landing-copy';
import type { AdminCalendarMutationState } from '@/lib/admin/actions';
import {
  buildMonthCells,
  formatDisplayTime,
  groupEventsByDate,
  todayLocal,
  type CalendarEventView,
} from '@/lib/calendar';
import { formatPolishDayLabel } from '@/lib/admin/availability-range';
import {
  appointmentPersonName,
  appointmentTrainingType,
  buildPersonSummaries,
  listPersonHistory,
  personKey,
  remainingSessions,
  sessionNumberForEvent,
  type PersonTrainingSummary,
} from '@/lib/admin/personal-calendar';

type Copy = LandingCopy['panel']['personalCalendar'];
type CalendarCopy = LandingCopy['panel']['calendar'];
type CalendarAction = (
  prev: AdminCalendarMutationState,
  formData: FormData,
) => Promise<AdminCalendarMutationState>;

const emptyState: AdminCalendarMutationState = { ok: false };
const PACKAGE_OPTIONS = [4, 8, 12];

function fill(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? ''));
}

function shortName(name: string) {
  const first = name.trim().split(/\s+/)[0] || name;
  return first.includes('@') ? first.split('@')[0] || first : first;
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

function PersonInfo({
  summary,
  sessionsDone,
  packageTotal,
  editing,
  copy,
}: {
  summary: PersonTrainingSummary | null;
  sessionsDone: string;
  packageTotal: string;
  editing: boolean;
  copy: Copy;
}) {
  const done = Number(sessionsDone) || (summary ? summary.count + (editing ? 0 : 1) : 1);
  const total = Number(packageTotal) || summary?.lastPackageTotal || 0;
  const leftNow = summary ? remainingSessions(total, summary.count) : undefined;
  const leftAfter = remainingSessions(total, done);

  return (
    <div className="rounded-[16px] border border-[rgba(90,110,85,0.22)] bg-[rgba(120,140,110,0.1)] px-4 py-3">
      {summary ? (
        <>
          <p className="text-[0.9375rem] font-semibold text-[#2f312f]">
            {fill(copy.personKnown, { name: summary.name, count: summary.count })}
          </p>
          {summary.lastDate ? (
            <p className="mt-1 text-[0.8125rem] leading-relaxed text-[#4a4e4a]">
              {fill(copy.lastVisit, {
                when: `${formatPolishDayLabel(summary.lastDate)}${summary.lastTime ? ` · ${formatDisplayTime(summary.lastTime)}` : ''}`,
                paid: summary.lastPaid === undefined ? '' : ` · ${summary.lastPaid ? copy.paidYes : copy.paidNo}`,
                type: summary.lastTrainingType ? ` · ${summary.lastTrainingType}` : '',
              })}
            </p>
          ) : null}
        </>
      ) : (
        <p className="text-[0.875rem] leading-relaxed text-[#4a4e4a]">{copy.personNew}</p>
      )}
      {total > 0 ? (
        <p className="mt-1 text-[0.8125rem] font-semibold text-[#3d4a38]">
          {fill(copy.sessionOf, { done, total })}
          {leftNow !== undefined ? ` · ${fill(copy.remaining, { count: leftNow, total })}` : ''}
          {!editing && leftAfter !== undefined ? ` · ${fill(copy.remainingAfter, { count: leftAfter })}` : ''}
        </p>
      ) : null}
    </div>
  );
}

export default function YuliaAppointmentCalendar({
  year,
  month,
  events,
  calendarCopy,
  copy,
  saveLabels,
  prevHref,
  nextHref,
  saveAction,
  deleteAction,
}: {
  year: number;
  month: number;
  events: CalendarEventView[];
  calendarCopy: CalendarCopy;
  copy: Copy;
  saveLabels: { save: string; saving: string };
  prevHref: string;
  nextHref: string;
  saveAction: CalendarAction;
  deleteAction: CalendarAction;
}) {
  const router = useRouter();
  const today = todayLocal();
  const cells = useMemo(() => buildMonthCells(year, month), [year, month]);
  const monthPrefix = `${year}-${String(month).padStart(2, '0')}`;
  const monthEvents = useMemo(
    () => events.filter((event) => event.date.startsWith(monthPrefix)),
    [events, monthPrefix],
  );
  const byDate = useMemo(() => groupEventsByDate(monthEvents), [monthEvents]);
  const summaries = useMemo(() => buildPersonSummaries(events), [events]);
  const history = useMemo(() => listPersonHistory(events), [events]);

  const defaultSelected = cells.some((cell) => cell.date === today)
    ? today
    : (cells.find((cell) => cell.date)?.date ?? today);

  const [selectedDate, setSelectedDate] = useState(defaultSelected);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [personName, setPersonName] = useState('');
  const [trainingType, setTrainingType] = useState('');
  const [time, setTime] = useState('');
  const [paid, setPaid] = useState(false);
  const [sessionsDone, setSessionsDone] = useState('');
  const [packageTotal, setPackageTotal] = useState('');
  const [notes, setNotes] = useState('');
  const [saveState, formAction] = useActionState(saveAction, emptyState);
  const [deleteState, deleteFormAction] = useActionState(deleteAction, emptyState);
  const [personOpen, setPersonOpen] = useState(false);
  const lastAutofillKey = useRef('');
  const personPickerRef = useRef<HTMLDivElement>(null);
  const dayPanelRef = useRef<HTMLDivElement>(null);
  const filteredHistory = useMemo(() => {
    const query = personKey(personName);
    if (!query) return history;
    return history.filter((item) => item.key.includes(query) || item.name.toLowerCase().includes(personName.trim().toLowerCase()));
  }, [history, personName]);

  const selectedEvents = byDate[selectedDate] ?? [];
  const activeSummary = personName.trim() ? summaries.get(personKey(personName)) ?? null : null;

  useEffect(() => {
    setSelectedDate(defaultSelected);
    resetForm();
  }, [defaultSelected]);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (!personPickerRef.current?.contains(event.target as Node)) {
        setPersonOpen(false);
      }
    }
    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, []);

  useEffect(() => {
    if (saveState.ok && saveState.at) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: copy.saved } }));
      resetForm();
      router.refresh();
    } else if (saveState.error === 'missing') {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: copy.missing } }));
    }
  }, [saveState.ok, saveState.at, saveState.error, copy.saved, copy.missing, router]);

  useEffect(() => {
    if (deleteState.ok && deleteState.at) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: copy.deleted } }));
      resetForm();
      router.refresh();
    }
  }, [deleteState.ok, deleteState.at, copy.deleted, router]);

  function resetForm() {
    setEditingId(null);
    setPersonName('');
    setTrainingType('');
    setTime('');
    setPaid(false);
    setSessionsDone('');
    setPackageTotal('');
    setNotes('');
    setPersonOpen(false);
    lastAutofillKey.current = '';
  }

  function applyPerson(name: string) {
    setPersonName(name);
    if (editingId) return;
    const key = personKey(name);
    const summary = summaries.get(key);
    if (!summary) {
      lastAutofillKey.current = '';
      return;
    }
    if (lastAutofillKey.current === key) return;
    lastAutofillKey.current = key;
    setSessionsDone(String(summary.count + 1));
    setPaid(Boolean(summary.lastPaid));
    if (summary.lastPackageTotal) setPackageTotal(String(summary.lastPackageTotal));
    if (summary.lastTrainingType) setTrainingType(summary.lastTrainingType);
  }

  function pickPerson(summary: PersonTrainingSummary) {
    applyPerson(summary.name);
    setPersonOpen(false);
  }

  function selectDay(date: string) {
    setSelectedDate(date);
    resetForm();
    window.requestAnimationFrame(() => {
      dayPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function startEdit(event: CalendarEventView) {
    const name = appointmentPersonName(event);
    setSelectedDate(event.date);
    setEditingId(event.id);
    setPersonName(name);
    setTrainingType(appointmentTrainingType(event));
    setTime(event.time ?? '');
    setPaid(Boolean(event.paid));
    setSessionsDone(String(sessionNumberForEvent(event, events)));
    setPackageTotal(event.packageTotal ? String(event.packageTotal) : '');
    setNotes(event.notes ?? '');
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[#5a6458]">
            {calendarCopy.today}
          </p>
          <h3 className="mt-1 text-[1.2rem] font-semibold tracking-tight text-[#2f312f]">
            {calendarCopy.months[month - 1]} {year}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={prevHref}
            className="landing-btn-ghost inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70 text-[#2f312f]"
            aria-label={calendarCopy.prev}
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
          </Link>
          <Link
            href={nextHref}
            className="landing-btn-ghost inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70 text-[#2f312f]"
            aria-label={calendarCopy.next}
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
          </Link>
        </div>
      </div>

      <div className="landing-calendar landing-calendar--yulia" role="grid" aria-label={`${calendarCopy.months[month - 1]} ${year}`}>
        {calendarCopy.weekdays.map((day) => (
          <div key={day} className="landing-calendar-weekday" role="columnheader">
            {day}
          </div>
        ))}
        {cells.map((cell, index) => {
          if (!cell.date || !cell.day) {
            return <div key={`empty-${index}`} className="landing-calendar-day landing-calendar-day--empty" />;
          }
          const dayEvents = byDate[cell.date] ?? [];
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
                {dayEvents.slice(0, 3).map((event) => {
                  const name = appointmentPersonName(event);
                  const label = `${event.time ? `${formatDisplayTime(event.time)} ` : ''}${shortName(name)}`;
                  return (
                    <span
                      key={event.id}
                      className={`landing-calendar-chip ${event.paid ? 'landing-calendar-chip--available' : 'landing-calendar-chip--booked'}`}
                    >
                      {label}
                    </span>
                  );
                })}
                {dayEvents.length > 3 ? (
                  <span className="landing-calendar-more">+{dayEvents.length - 3}</span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>

      <div
        ref={dayPanelRef}
        className="yulia-day-panel rounded-[18px] border border-[rgba(63,66,62,0.22)] bg-white/70 p-4 shadow-[0_8px_24px_rgba(30,32,28,0.08)] sm:p-5"
      >
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#5a6458]">
          {copy.dayLabel} · {formatPolishDayLabel(selectedDate)}
        </p>

        {selectedEvents.length === 0 ? (
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4a4e4a]">{copy.emptyDay}</p>
        ) : (
          <ul className="mt-3 space-y-2.5">
            {selectedEvents.map((event) => {
              const name = appointmentPersonName(event);
              const type = appointmentTrainingType(event);
              const done = sessionNumberForEvent(event, events);
              const total = event.packageTotal;
              return (
                <li
                  key={event.id}
                  className={`rounded-[16px] border px-4 py-3 ${
                    event.paid
                      ? 'border-[rgba(90,110,85,0.22)] bg-[rgba(120,140,110,0.1)]'
                      : 'border-[rgba(140,110,85,0.22)] bg-[rgba(180,140,110,0.1)]'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">
                        {event.paid ? copy.paidYes : copy.paidNo}
                        {event.time ? ` · ${formatDisplayTime(event.time)}` : ''}
                        {` · ${formatPolishDayLabel(event.date)}`}
                      </p>
                      <p className="mt-1 text-[0.975rem] font-semibold text-[#2f312f]">{name}</p>
                      <p className="mt-1 text-[0.875rem] leading-relaxed text-[#4a4e4a]">
                        {[
                          type,
                          total ? fill(copy.sessionOf, { done, total }) : `${copy.sessionsLabel}: ${done}`,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                      {event.notes ? (
                        <p className="mt-1 text-[0.875rem] leading-relaxed text-[#4a4e4a]">{event.notes}</p>
                      ) : null}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(event)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(55,58,54,0.16)] bg-white/80 px-3 py-1.5 text-[0.75rem] font-semibold text-[#2f312f]"
                      >
                        <Pencil className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden />
                        {calendarCopy.edit}
                      </button>
                      <form
                        action={deleteFormAction}
                        onSubmit={(e) => {
                          if (!window.confirm(copy.confirmDelete)) e.preventDefault();
                        }}
                      >
                        <input type="hidden" name="id" value={event.id} />
                        <DeleteButton label={calendarCopy.delete} />
                      </form>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <form action={formAction} className="mt-5 flex flex-col gap-3 border-t border-[rgba(55,58,54,0.1)] pt-5">
          {editingId ? <input type="hidden" name="id" value={editingId} /> : null}
          <input type="hidden" name="date" value={selectedDate} />
          <input type="hidden" name="paid" value={paid ? '1' : '0'} />

          <div className="yulia-person-picker" ref={personPickerRef}>
            <label htmlFor="yulia-person" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
              {copy.personLabel}
            </label>
            <input
              id="yulia-person"
              name="personName"
              value={personName}
              onChange={(e) => {
                applyPerson(e.target.value);
                setPersonOpen(true);
              }}
              onFocus={() => setPersonOpen(true)}
              placeholder={copy.personPlaceholder}
              required
              className="landing-form-input mt-2 w-full rounded-[16px] px-4 py-3 text-[0.9375rem]"
              autoComplete="off"
              role="combobox"
              aria-expanded={personOpen}
              aria-controls="yulia-person-history"
            />
            {history.length > 0 ? (
              <p className="mt-1.5 text-[0.75rem] leading-relaxed text-[#5a6458]">{copy.historyHint}</p>
            ) : null}
            {personOpen && filteredHistory.length > 0 ? (
              <ul id="yulia-person-history" className="yulia-person-picker__list" role="listbox">
                {filteredHistory.map((item) => {
                  const left = remainingSessions(item.lastPackageTotal, item.count);
                  return (
                    <li key={item.key}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={personKey(personName) === item.key}
                        className={`yulia-person-picker__item ${personKey(personName) === item.key ? 'is-active' : ''}`}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => pickPerson(item)}
                      >
                        <span className="text-[0.9375rem] font-semibold">{item.name}</span>
                        <span className="text-[0.75rem] text-[#5a6458]">
                          {[
                            item.lastPackageTotal
                              ? fill(copy.remaining, { count: left ?? 0, total: item.lastPackageTotal })
                              : fill(copy.personKnown, { name: item.name, count: item.count }),
                            item.lastDate
                              ? `${formatPolishDayLabel(item.lastDate)}${item.lastTime ? ` · ${formatDisplayTime(item.lastTime)}` : ''}`
                              : '',
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>

          {personName.trim() ? (
            <PersonInfo
              summary={editingId ? summaries.get(personKey(personName)) ?? null : activeSummary}
              sessionsDone={sessionsDone}
              packageTotal={packageTotal}
              editing={Boolean(editingId)}
              copy={copy}
            />
          ) : null}

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="yulia-type" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                {copy.trainingTypeLabel}
              </label>
              <input
                id="yulia-type"
                name="trainingType"
                value={trainingType}
                onChange={(e) => setTrainingType(e.target.value)}
                placeholder={copy.trainingTypePlaceholder}
                className="landing-form-input mt-2 w-full rounded-[16px] px-4 py-3 text-[0.9375rem]"
              />
            </div>
            <div>
              <label htmlFor="yulia-time" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                {calendarCopy.timeLabel}
              </label>
              <input
                id="yulia-time"
                name="time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="landing-form-input mt-2 w-full rounded-[16px] px-4 py-3 text-[0.9375rem]"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <p className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">{copy.paidLabel}</p>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setPaid(true)}
                  className={`min-h-11 flex-1 rounded-full border px-3 text-[0.75rem] font-semibold ${
                    paid
                      ? 'border-[rgba(90,110,85,0.35)] bg-[rgba(120,140,110,0.22)] text-[#2f312f]'
                      : 'border-[rgba(55,58,54,0.16)] bg-white/70 text-[#5a6458]'
                  }`}
                >
                  {copy.paidYes}
                </button>
                <button
                  type="button"
                  onClick={() => setPaid(false)}
                  className={`min-h-11 flex-1 rounded-full border px-3 text-[0.75rem] font-semibold ${
                    !paid
                      ? 'border-[rgba(140,110,85,0.35)] bg-[rgba(180,140,110,0.22)] text-[#2f312f]'
                      : 'border-[rgba(55,58,54,0.16)] bg-white/70 text-[#5a6458]'
                  }`}
                >
                  {copy.paidNo}
                </button>
              </div>
            </div>
            <div>
              <label htmlFor="yulia-sessions" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                {copy.sessionsLabel}
              </label>
              <input
                id="yulia-sessions"
                name="sessionsDone"
                type="number"
                min={0}
                max={999}
                value={sessionsDone}
                onChange={(e) => setSessionsDone(e.target.value)}
                className="landing-form-input mt-2 w-full rounded-[16px] px-4 py-3 text-[0.9375rem]"
              />
            </div>
            <div>
              <label htmlFor="yulia-package" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                {copy.packageLabel}
              </label>
              <input
                id="yulia-package"
                name="packageTotal"
                type="number"
                min={1}
                max={999}
                list="yulia-package-list"
                value={packageTotal}
                onChange={(e) => {
                  setPackageTotal(e.target.value);
                  if (!editingId && !sessionsDone && e.target.value) setSessionsDone('1');
                }}
                placeholder={copy.packageNone}
                className="landing-form-input mt-2 w-full rounded-[16px] px-4 py-3 text-[0.9375rem]"
              />
              <datalist id="yulia-package-list">
                {PACKAGE_OPTIONS.map((count) => (
                  <option key={count} value={count} />
                ))}
              </datalist>
            </div>
          </div>

          <div>
            <label htmlFor="yulia-notes" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
              {calendarCopy.notesLabel}
            </label>
            <textarea
              id="yulia-notes"
              name="notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={copy.notesPlaceholder}
              className="landing-form-input mt-2 w-full resize-y rounded-[16px] px-4 py-3 text-[0.9375rem]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SaveButton label={editingId ? saveLabels.save : copy.add} savingLabel={saveLabels.saving} />
            {editingId ? (
              <button
                type="button"
                onClick={resetForm}
                className="landing-btn-ghost rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70 px-5 py-2.5 text-sm font-semibold text-[#2f312f]"
              >
                {calendarCopy.cancel}
              </button>
            ) : null}
          </div>
        </form>
      </div>
    </div>
  );
}
