import type { CalendarEventView } from '@/lib/calendar';

export type PersonTrainingSummary = {
  key: string;
  name: string;
  count: number;
  lastPaid?: boolean;
  lastPackageTotal?: number;
  lastTrainingType?: string;
  lastDate?: string;
  lastTime?: string;
  remaining?: number;
};

export function remainingSessions(packageTotal?: number, used?: number): number | undefined {
  if (!packageTotal || packageTotal <= 0) return undefined;
  return Math.max(0, packageTotal - Math.max(0, used ?? 0));
}

export function personKey(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function appointmentPersonName(event: CalendarEventView): string {
  return event.personName?.trim() || event.title.trim();
}

export function appointmentTrainingType(event: CalendarEventView): string {
  return event.trainingType?.trim() || '';
}

export function buildPersonSummaries(events: CalendarEventView[]): Map<string, PersonTrainingSummary> {
  const map = new Map<string, PersonTrainingSummary>();
  const sorted = [...events].sort(
    (a, b) => a.date.localeCompare(b.date) || (a.time ?? '').localeCompare(b.time ?? ''),
  );

  for (const event of sorted) {
    const name = appointmentPersonName(event);
    if (!name) continue;
    const key = personKey(name);
    const existing = map.get(key);
    const count = (existing?.count ?? 0) + 1;
    const lastPackageTotal = event.packageTotal ?? existing?.lastPackageTotal;
    map.set(key, {
      key,
      name: existing?.name || name,
      count,
      lastPaid: event.paid,
      lastPackageTotal,
      lastTrainingType: appointmentTrainingType(event) || existing?.lastTrainingType,
      lastDate: event.date,
      lastTime: event.time,
      remaining: remainingSessions(lastPackageTotal, count),
    });
  }

  return map;
}

export function listPersonHistory(events: CalendarEventView[]): PersonTrainingSummary[] {
  return [...buildPersonSummaries(events).values()].sort((a, b) => {
    const dateCmp = (b.lastDate ?? '').localeCompare(a.lastDate ?? '');
    if (dateCmp !== 0) return dateCmp;
    return (b.lastTime ?? '').localeCompare(a.lastTime ?? '') || a.name.localeCompare(b.name, 'pl');
  });
}

export function sessionNumberForEvent(event: CalendarEventView, history: CalendarEventView[]): number {
  if (event.sessionsDone && event.sessionsDone > 0) return event.sessionsDone;
  const key = personKey(appointmentPersonName(event));
  const same = history
    .filter((item) => personKey(appointmentPersonName(item)) === key)
    .sort((a, b) => a.date.localeCompare(b.date) || (a.time ?? '').localeCompare(b.time ?? '') || a.id.localeCompare(b.id));
  const index = same.findIndex((item) => item.id === event.id);
  return index >= 0 ? index + 1 : same.length;
}

export function parseOptionalCount(value: string, min: number, max: number): number | undefined {
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) return undefined;
  const rounded = Math.round(parsed);
  if (rounded < min || rounded > max) return undefined;
  return rounded;
}
