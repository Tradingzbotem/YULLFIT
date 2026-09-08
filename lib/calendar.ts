import type { CalendarEvent, PersonalTrainingSlot } from '@/lib/schemas/konto';
import type { DbRecord } from '@/lib/db';

export type CalendarEventView = CalendarEvent & { id: string };
export type PtSlotView = PersonalTrainingSlot & { id: string };

export const PT_CANCEL_HOURS = 12;

const MONTH_RE = /^(\d{4})-(\d{2})$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isCalendarEventPayload(value: unknown): value is CalendarEvent {
  if (!value || typeof value !== 'object') return false;
  const v = value as Partial<CalendarEvent>;
  return v.kind === 'calendar_event' && typeof v.title === 'string' && (v.source === 'admin' || v.source === 'client');
}

export function toCalendarEventView(row: DbRecord<unknown>): CalendarEventView | null {
  if (!isCalendarEventPayload(row.payload)) return null;
  return {
    ...row.payload,
    id: row.id,
    date: row.date || row.payload.date,
  };
}

export function parseMonthParam(value?: string | null): { year: number; month: number } {
  const now = new Date();
  const fallback = { year: now.getFullYear(), month: now.getMonth() + 1 };
  if (!value) return fallback;
  const match = MONTH_RE.exec(value);
  if (!match) return fallback;
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (!Number.isInteger(year) || month < 1 || month > 12) return fallback;
  return { year, month };
}

export function formatMonthParam(year: number, month: number): string {
  return `${year}-${String(month).padStart(2, '0')}`;
}

export function shiftMonth(year: number, month: number, delta: number): { year: number; month: number } {
  const date = new Date(year, month - 1 + delta, 1);
  return { year: date.getFullYear(), month: date.getMonth() + 1 };
}

export function monthBounds(year: number, month: number): { from: string; to: string } {
  const last = new Date(year, month, 0).getDate();
  return {
    from: `${formatMonthParam(year, month)}-01`,
    to: `${formatMonthParam(year, month)}-${String(last).padStart(2, '0')}`,
  };
}

export function isValidDateString(value: string): boolean {
  if (!DATE_RE.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

export function normalizeTime(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  const match = /^(\d{1,2}):(\d{2})$/.exec(trimmed);
  if (!match) return undefined;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return undefined;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export type MonthCell = {
  date: string | null;
  day: number | null;
};

export function buildMonthCells(year: number, month: number): MonthCell[] {
  const first = new Date(year, month - 1, 1);
  const lastDay = new Date(year, month, 0).getDate();
  const mondayOffset = (first.getDay() + 6) % 7;
  const cells: MonthCell[] = [];

  for (let i = 0; i < mondayOffset; i += 1) {
    cells.push({ date: null, day: null });
  }
  for (let day = 1; day <= lastDay; day += 1) {
    cells.push({
      date: `${formatMonthParam(year, month)}-${String(day).padStart(2, '0')}`,
      day,
    });
  }
  while (cells.length % 7 !== 0) {
    cells.push({ date: null, day: null });
  }
  return cells;
}

export function dateLocal(now = new Date()): string {
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export function todayLocal(): string {
  return dateLocal();
}

export type UpcomingRelativeDay = 'today' | 'tomorrow' | 'later';

export function upcomingRelativeDay(date: string, now = new Date()): UpcomingRelativeDay {
  const today = dateLocal(now);
  if (date === today) return 'today';
  if (date === shiftDate(today, 1)) return 'tomorrow';
  return 'later';
}

export function formatDisplayTime(time: string): string {
  const [hours, minutes = '00'] = time.split(':');
  const hour = Number(hours);
  if (!Number.isFinite(hour)) return time;
  return `${hour}:${minutes.padStart(2, '0')}`;
}

export function formatUpcomingWhen(date: string, locale: string): string {
  const [year, month, day] = date.split('-').map(Number);
  const formatted = new Date(year, month - 1, day).toLocaleDateString(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function shiftDate(date: string, days: number): string {
  const [year, month, day] = date.split('-').map(Number);
  const next = new Date(year, month - 1, day + days);
  return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-${String(next.getDate()).padStart(2, '0')}`;
}

export function weekBounds(date: string): { from: string; to: string } {
  const [year, month, day] = date.split('-').map(Number);
  const current = new Date(year, month - 1, day);
  const mondayOffset = (current.getDay() + 6) % 7;
  const from = shiftDate(date, -mondayOffset);
  return { from, to: shiftDate(from, 6) };
}

export function groupEventsByDate(events: CalendarEventView[]): Record<string, CalendarEventView[]> {
  const map: Record<string, CalendarEventView[]> = {};
  for (const event of events) {
    const list = map[event.date] ?? [];
    list.push(event);
    map[event.date] = list;
  }
  for (const date of Object.keys(map)) {
    map[date].sort((a, b) => (a.time ?? '99:99').localeCompare(b.time ?? '99:99') || a.title.localeCompare(b.title));
  }
  return map;
}

export function isPtSlotPayload(value: unknown): value is PersonalTrainingSlot {
  if (!value || typeof value !== 'object') return false;
  const v = value as Partial<PersonalTrainingSlot>;
  return (
    v.kind === 'pt_slot' &&
    typeof v.date === 'string' &&
    typeof v.time === 'string' &&
    (v.status === 'available' || v.status === 'booked')
  );
}

export function toPtSlotView(row: DbRecord<unknown>): PtSlotView | null {
  if (!isPtSlotPayload(row.payload)) return null;
  return {
    ...row.payload,
    id: row.id,
    date: row.date || row.payload.date,
  };
}

export function groupSlotsByDate(slots: PtSlotView[]): Record<string, PtSlotView[]> {
  const map: Record<string, PtSlotView[]> = {};
  for (const slot of slots) {
    const list = map[slot.date] ?? [];
    list.push(slot);
    map[slot.date] = list;
  }
  for (const date of Object.keys(map)) {
    map[date].sort((a, b) => a.time.localeCompare(b.time));
  }
  return map;
}

export function slotDateTime(date: string, time: string): Date {
  const [year, month, day] = date.split('-').map(Number);
  const [hours, minutes] = time.split(':').map(Number);
  return new Date(year, month - 1, day, hours, minutes, 0, 0);
}

export function isSlotInPast(date: string, time: string, now = new Date()): boolean {
  return slotDateTime(date, time).getTime() <= now.getTime();
}

export function canCancelPtBooking(
  date: string,
  time: string,
  hours = PT_CANCEL_HOURS,
  now = new Date(),
): boolean {
  return slotDateTime(date, time).getTime() - now.getTime() >= hours * 60 * 60 * 1000;
}
