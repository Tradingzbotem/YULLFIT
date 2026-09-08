import { deleteEntry, getEntry, listEntries, saveEntry } from '@/lib/db';
import { toCalendarEventView, type CalendarEventView } from '@/lib/calendar';
import type { CalendarEvent } from '@/lib/schemas/konto';

export async function listCalendarEvents(
  userId: string,
  from?: string,
  to?: string,
): Promise<CalendarEventView[]> {
  const rows = await listEntries<unknown>(userId, 'trainings', {
    ...(from && to ? { from, to } : {}),
    order: 'asc',
  });
  return rows.map(toCalendarEventView).filter((event): event is CalendarEventView => event !== null);
}

export async function getCalendarEvent(
  userId: string,
  id: string,
): Promise<CalendarEventView | null> {
  const row = await getEntry<unknown>(userId, 'trainings', id);
  return row ? toCalendarEventView(row) : null;
}

export async function upsertCalendarEvent(
  userId: string,
  payload: CalendarEvent,
  existingId?: string,
): Promise<CalendarEventView> {
  if (existingId) {
    await deleteEntry(userId, 'trainings', existingId);
  }
  const saved = await saveEntry(userId, 'trainings', payload);
  return {
    ...payload,
    id: saved.id,
    date: saved.date || payload.date,
  };
}

export async function removeCalendarEvent(userId: string, id: string): Promise<boolean> {
  return deleteEntry(userId, 'trainings', id);
}
