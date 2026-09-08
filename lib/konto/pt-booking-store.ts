import { deleteEntry, getEntry, listEntries, saveEntry, updateEntry } from '@/lib/db';
import {
  canCancelPtBooking,
  isSlotInPast,
  todayLocal,
  toPtSlotView,
  type PtSlotView,
} from '@/lib/calendar';
import type { PersonalTrainingSlot, PtBookingPermission } from '@/lib/schemas/konto';

export const PT_SLOTS_OWNER = '__yullfit_pt_slots__';
export const PT_SESSION_TITLE = 'Trening personalny';

export async function listPtSlots(from: string, to: string): Promise<PtSlotView[]> {
  const rows = await listEntries<unknown>(PT_SLOTS_OWNER, 'trainings', { from, to, order: 'asc' });
  return rows.map(toPtSlotView).filter((slot): slot is PtSlotView => slot !== null);
}

export async function resolveSlotBookerNames(slots: PtSlotView[]): Promise<PtSlotView[]> {
  const emails = [
    ...new Set(slots.map((slot) => slot.bookedBy).filter((email): email is string => Boolean(email))),
  ];
  if (emails.length === 0) return slots;

  const names = new Map<string, string>();
  await Promise.all(
    emails.map(async (email) => {
      const profile = await listEntries<{ name?: string }>(email, 'profile', { order: 'desc', limit: 1 });
      names.set(email, profile[0]?.payload?.name?.trim() || email);
    }),
  );

  return slots.map((slot) => {
    if (!slot.bookedBy) return slot;
    const existing = slot.bookedByName?.trim();
    if (existing && existing !== slot.bookedBy) return slot;
    return { ...slot, bookedByName: names.get(slot.bookedBy) || slot.bookedBy };
  });
}

export async function getPtSlot(id: string): Promise<PtSlotView | null> {
  const row = await getEntry<unknown>(PT_SLOTS_OWNER, 'trainings', id);
  return row ? toPtSlotView(row) : null;
}

export async function createPtSlot(date: string, time: string): Promise<PtSlotView> {
  const payload: PersonalTrainingSlot = {
    kind: 'pt_slot',
    date,
    time,
    status: 'available',
  };
  const saved = await saveEntry(PT_SLOTS_OWNER, 'trainings', payload);
  return {
    ...payload,
    id: saved.id,
    date: saved.date || date,
  };
}

export async function updatePtSlot(id: string, payload: PersonalTrainingSlot): Promise<PtSlotView | null> {
  const saved = await updateEntry(PT_SLOTS_OWNER, 'trainings', id, payload);
  return saved ? toPtSlotView(saved) : null;
}

export async function removePtSlot(id: string): Promise<boolean> {
  return deleteEntry(PT_SLOTS_OWNER, 'trainings', id);
}

export async function findSlotAt(date: string, time: string, exceptId?: string): Promise<PtSlotView | null> {
  const slots = await listPtSlots(date, date);
  return slots.find((slot) => slot.time === time && slot.id !== exceptId) ?? null;
}

export async function getBookingPermission(email: string): Promise<boolean> {
  const rows = await listEntries<{ kind?: string; enabled?: boolean }>(email, 'relations', {
    order: 'desc',
    limit: 40,
  });
  return rows.some((row) => row.payload?.kind === 'pt_booking_permission' && row.payload.enabled === true);
}

export async function setBookingPermission(email: string, enabled: boolean): Promise<void> {
  const rows = await listEntries<{ kind?: string }>(email, 'relations', { order: 'desc', limit: 40 });
  for (const row of rows) {
    if (row.payload?.kind === 'pt_booking_permission') {
      await deleteEntry(email, 'relations', row.id);
    }
  }
  const payload: PtBookingPermission = {
    kind: 'pt_booking_permission',
    enabled,
    date: todayLocal(),
  };
  await saveEntry(email, 'relations', payload);
}

export async function releaseSlotsBookedBy(email: string): Promise<number> {
  const target = email.trim().toLowerCase();
  if (!target) return 0;

  const rows = await listEntries<unknown>(PT_SLOTS_OWNER, 'trainings', { order: 'asc' });
  const slots = rows.map(toPtSlotView).filter((slot): slot is PtSlotView => slot !== null);
  let released = 0;

  for (const slot of slots) {
    if (slot.status !== 'booked' || slot.bookedBy?.trim().toLowerCase() !== target) continue;
    await updatePtSlot(slot.id, {
      kind: 'pt_slot',
      date: slot.date,
      time: slot.time,
      status: 'available',
    });
    released += 1;
  }

  return released;
}

export async function listBookingPermissions(emails: string[]): Promise<Map<string, boolean>> {
  const map = new Map<string, boolean>();
  await Promise.all(
    emails.map(async (email) => {
      map.set(email, await getBookingPermission(email));
    }),
  );
  return map;
}

export function slotIsBookable(slot: PtSlotView): boolean {
  return slot.status === 'available' && !isSlotInPast(slot.date, slot.time);
}

export function slotCanBeCancelledByClient(slot: PtSlotView): boolean {
  return slot.status === 'booked' && canCancelPtBooking(slot.date, slot.time);
}
