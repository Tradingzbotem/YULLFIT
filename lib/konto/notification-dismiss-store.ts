import { listEntries, saveEntry, updateEntry } from '@/lib/db';
import { todayLocal } from '@/lib/calendar';

const DISMISS_KIND = 'notification_dismissed';
const MAX_DISMISSED = 80;

type DismissedPayload = {
  kind: typeof DISMISS_KIND;
  ids: string[];
  date: string;
};

function isDismissedPayload(payload: { kind?: string; ids?: unknown } | null | undefined): payload is DismissedPayload {
  return payload?.kind === DISMISS_KIND && Array.isArray(payload.ids);
}

export function isDismissibleNotificationId(id: string): boolean {
  return id.length > 0 && id.length <= 200 && !/\s/.test(id);
}

async function findDismissedRecord(userId: string) {
  const rows = await listEntries<{ kind?: string; ids?: string[] }>(userId, 'relations', {
    order: 'desc',
    limit: 80,
  });
  return rows.find((row) => isDismissedPayload(row.payload)) ?? null;
}

export async function listDismissedNotificationIds(userId: string): Promise<Set<string>> {
  if (!userId || userId === 'demo') return new Set();
  try {
    const row = await findDismissedRecord(userId);
    return new Set(isDismissedPayload(row?.payload) ? row.payload.ids : []);
  } catch {
    return new Set();
  }
}

export async function dismissPanelNotification(userId: string, id: string): Promise<void> {
  if (!userId || userId === 'demo' || !isDismissibleNotificationId(id)) return;

  const existing = await findDismissedRecord(userId);
  const ids = isDismissedPayload(existing?.payload) ? existing.payload.ids : [];
  if (ids.includes(id)) return;

  const payload: DismissedPayload = {
    kind: DISMISS_KIND,
    ids: [id, ...ids].slice(0, MAX_DISMISSED),
    date: todayLocal(),
  };

  if (existing) {
    await updateEntry(userId, 'relations', existing.id, payload);
    return;
  }

  await saveEntry(userId, 'relations', payload);
}
