import { listStoredActivities } from '@/lib/admin/activity-store';
import { findUnreadCoachMessage, type UnreadCoachMessage } from '@/lib/konto/coach-inbox';
import { getChatPermission } from '@/lib/konto/chat-permission-store';
import { listDismissedNotificationIds } from '@/lib/konto/notification-dismiss-store';
import type { PanelNotification } from '@/lib/konto/panel-notification-types';
import {
  findPanelTrainingNotices,
  type AvailableSlotsSummary,
} from '@/lib/konto/upcoming-training';

export type { PanelNotification, PanelNotificationType } from '@/lib/konto/panel-notification-types';

const BOOKING_CHANGE_WINDOW_MS = 48 * 60 * 60 * 1000;

function sameEmail(left?: string | null, right?: string | null): boolean {
  return Boolean(left && right && left.trim().toLowerCase() === right.trim().toLowerCase());
}

export async function findRecentBookingChanges(userId: string): Promise<PanelNotification[]> {
  try {
    const items = await listStoredActivities(40);
    const cutoff = Date.now() - BOOKING_CHANGE_WINDOW_MS;
    return items
      .filter((item) => item.type === 'cancel')
      .filter((item) => sameEmail(item.actorEmail, userId) || sameEmail(item.meta?.email, userId))
      .filter((item) => {
        const stamp = new Date(item.createdAt).getTime();
        return Number.isFinite(stamp) && stamp >= cutoff;
      })
      .slice(0, 3)
      .map((item) => ({
        id: `booking-change:${item.id}`,
        type: 'booking_change' as const,
        date: item.meta?.date,
        time: item.meta?.time,
        href: item.meta?.date ? `/konto/kalendarz?month=${item.meta.date.slice(0, 7)}` : '/konto/kalendarz',
      }));
  } catch {
    return [];
  }
}

export function mapPanelNotifications(input: {
  unreadCoachMessage?: UnreadCoachMessage | null;
  availableSlots?: AvailableSlotsSummary | null;
  bookingChanges?: PanelNotification[];
}): PanelNotification[] {
  const items: PanelNotification[] = [];

  if (input.unreadCoachMessage) {
    items.push({
      id: `coach:${input.unreadCoachMessage.id}`,
      type: 'coach_message',
      preview: input.unreadCoachMessage.preview,
      href: '/konto/trener',
    });
  }

  if (input.availableSlots) {
    items.push({
      id: `slot:${input.availableSlots.date}:${input.availableSlots.time}`,
      type: 'available_slot',
      date: input.availableSlots.date,
      time: input.availableSlots.time,
      href: `/konto/kalendarz?month=${input.availableSlots.date.slice(0, 7)}`,
    });
  }

  if (input.bookingChanges?.length) {
    items.push(...input.bookingChanges);
  }

  return items;
}

export function withoutDismissedNotifications(
  items: PanelNotification[],
  dismissedIds: Set<string>,
): PanelNotification[] {
  if (dismissedIds.size === 0) return items;
  return items.filter((item) => !dismissedIds.has(item.id));
}

export async function collectPanelNotifications(userId: string): Promise<PanelNotification[]> {
  if (!userId || userId === 'demo') return [];

  const [unreadCoachMessage, notices, bookingChanges, canChat, dismissedIds] = await Promise.all([
    findUnreadCoachMessage(userId),
    findPanelTrainingNotices(userId),
    findRecentBookingChanges(userId),
    getChatPermission(userId),
    listDismissedNotificationIds(userId),
  ]);

  return withoutDismissedNotifications(
    mapPanelNotifications({
      unreadCoachMessage: canChat ? unreadCoachMessage : null,
      availableSlots: notices.availableSlots,
      bookingChanges,
    }),
    dismissedIds,
  );
}
