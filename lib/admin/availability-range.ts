import { normalizeTime } from '@/lib/calendar';

export const PT_SLOT_DURATIONS = [30, 45, 60, 90] as const;
export type PtSlotDuration = (typeof PT_SLOT_DURATIONS)[number];

export const PT_SLOT_INTERVALS = [
  { value: 60, label: 'Co godzinę' },
  { value: 90, label: 'Co 1,5 godziny' },
] as const;

export type AvailabilityRangeError = 'missing' | 'range' | 'duration';

export type SlotRangeConflict = {
  time: string;
  status: 'available' | 'booked';
};

export function isPtSlotDuration(value: number): value is PtSlotDuration {
  return (PT_SLOT_DURATIONS as readonly number[]).includes(value);
}

export function timeToMinutes(time: string): number | null {
  const normalized = normalizeTime(time);
  if (!normalized) return null;
  const [hours, minutes] = normalized.split(':').map(Number);
  return hours * 60 + minutes;
}

export function minutesToTime(total: number): string {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export function slotsOverlap(a: string, b: string, durationMin: number): boolean {
  const aMin = timeToMinutes(a);
  const bMin = timeToMinutes(b);
  if (aMin === null || bMin === null || durationMin <= 0) return false;
  return aMin < bMin + durationMin && bMin < aMin + durationMin;
}

export function buildAvailabilityTimes(
  from: string,
  to: string,
  durationMin: number,
): { ok: true; times: string[] } | { ok: false; error: AvailabilityRangeError } {
  const start = timeToMinutes(from);
  const end = timeToMinutes(to);
  if (start === null || end === null) return { ok: false, error: 'missing' };
  if (end <= start) return { ok: false, error: 'range' };
  if (!isPtSlotDuration(durationMin)) return { ok: false, error: 'duration' };
  if (start + durationMin > end) return { ok: false, error: 'duration' };

  const times: string[] = [];
  for (let current = start; current + durationMin <= end; current += durationMin) {
    times.push(minutesToTime(current));
  }
  if (times.length === 0) return { ok: false, error: 'duration' };
  return { ok: true, times };
}

export function findSlotRangeConflicts(
  times: string[],
  existing: Array<{ time: string; status: 'available' | 'booked' }>,
  durationMin: number,
): SlotRangeConflict[] {
  const conflicts: SlotRangeConflict[] = [];
  const seen = new Set<string>();

  for (const time of times) {
    for (const slot of existing) {
      if (!slotsOverlap(time, slot.time, durationMin) || seen.has(slot.time)) continue;
      seen.add(slot.time);
      conflicts.push({ time: slot.time, status: slot.status });
    }
  }

  return conflicts.sort((a, b) => a.time.localeCompare(b.time));
}

export function formatPolishDayLabel(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  if (!year || !month || !day) return date;
  const formatted = new Date(year, month - 1, day).toLocaleDateString('pl-PL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function formatConflictMessage(conflicts: SlotRangeConflict[]): string {
  if (conflicts.length === 0) return '';
  const parts = conflicts.map((item) => {
    const kind = item.status === 'booked' ? 'trening' : 'wolny termin';
    return `${item.time} (${kind})`;
  });
  return `Nie dodano terminów. Kolizja o: ${parts.join(', ')}.`;
}

export function polishSlotNoun(count: number): string {
  if (count === 1) return 'termin';
  if (count >= 2 && count <= 4) return 'terminy';
  return 'terminów';
}

export function formatCreatedSlotsMessage(count: number): string {
  if (count === 1) return 'Dodano 1 wolny termin.';
  if (count >= 2 && count <= 4) return `Dodano ${count} wolne terminy.`;
  return `Dodano ${count} wolnych terminów.`;
}

export function formatAddSlotsLabel(count: number): string {
  if (count <= 1) return 'Dodaj wolny termin';
  if (count <= 4) return `Dodaj ${count} wolne terminy`;
  return `Dodaj ${count} wolnych terminów`;
}
