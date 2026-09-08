import { isSlotInPast, shiftDate, todayLocal } from '@/lib/calendar';
import { getBookingPermission, listPtSlots, slotIsBookable } from '@/lib/konto/pt-booking-store';

export type UpcomingTraining = {
  date: string;
  time: string;
};

export type AvailableSlotsSummary = {
  count: number;
  date: string;
  time: string;
};

export type PanelTrainingNotices = {
  upcoming: UpcomingTraining | null;
  availableSlots: AvailableSlotsSummary | null;
};

const LOOKAHEAD_DAYS = 120;

function sameEmail(left?: string, right?: string): boolean {
  return Boolean(left && right && left.trim().toLowerCase() === right.trim().toLowerCase());
}

function bySlotTime<T extends { date: string; time: string }>(a: T, b: T): number {
  return a.date.localeCompare(b.date) || a.time.localeCompare(b.time);
}

export async function findUpcomingPtBooking(userId: string): Promise<UpcomingTraining | null> {
  const { upcoming } = await findPanelTrainingNotices(userId);
  return upcoming;
}

export async function findPanelTrainingNotices(userId: string): Promise<PanelTrainingNotices> {
  if (!userId || userId === 'demo') return { upcoming: null, availableSlots: null };

  const from = todayLocal();
  const to = shiftDate(from, LOOKAHEAD_DAYS);
  const [slots, canBook] = await Promise.all([listPtSlots(from, to), getBookingPermission(userId)]);

  const next = slots
    .filter((slot) => slot.status === 'booked' && sameEmail(slot.bookedBy, userId) && !isSlotInPast(slot.date, slot.time))
    .sort(bySlotTime)[0];

  const free = canBook ? slots.filter(slotIsBookable).sort(bySlotTime) : [];
  const nearest = free[0];

  return {
    upcoming: next ? { date: next.date, time: next.time } : null,
    availableSlots: nearest ? { count: free.length, date: nearest.date, time: nearest.time } : null,
  };
}
