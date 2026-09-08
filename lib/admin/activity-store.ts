import { deleteEntry, listEntries, saveEntry, updateEntry, type DbRecord } from '@/lib/db';
import {
  ADMIN_ACTIVITY_OWNER,
  isAdminActivityPayload,
  type AdminActivityPayload,
  type AdminInboxItem,
} from '@/lib/admin/activity-model';

export {
  ACTIVITY_TYPE_LABELS,
  ADMIN_ACTIVITY_OWNER,
  ADMIN_ACTIVITY_TYPES,
  activityActorHref,
  activityContactHref,
  clipText,
  formatActivityWhen,
  isAdminActivityPayload,
  type AdminActivityMeta,
  type AdminActivityPayload,
  type AdminActivityType,
  type AdminInboxItem,
} from '@/lib/admin/activity-model';

function todayLocal(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export function toInboxItem(row: DbRecord<AdminActivityPayload>): AdminInboxItem {
  return {
    ...row.payload,
    id: row.id,
    createdAt: row.payload.createdAt || row.created_at,
    read: Boolean(row.payload.read),
  };
}

export async function listStoredActivities(limit = 120): Promise<AdminInboxItem[]> {
  const rows = await listEntries<AdminActivityPayload>(ADMIN_ACTIVITY_OWNER, 'notes', {
    order: 'desc',
    limit,
  });
  return rows.filter((row) => isAdminActivityPayload(row.payload)).map(toInboxItem);
}

export async function logAdminActivity(
  input: Omit<AdminActivityPayload, 'kind' | 'read' | 'date' | 'createdAt'> & {
    read?: boolean;
    createdAt?: string;
  },
): Promise<AdminInboxItem> {
  const createdAt = input.createdAt || new Date().toISOString();
  const existing = await listStoredActivities(160);
  const duplicate = existing.find((item) => item.sourceId === input.sourceId);
  if (duplicate && (duplicate.read === false || input.read)) return duplicate;

  const payload: AdminActivityPayload = {
    kind: 'admin_activity',
    type: input.type,
    title: input.title,
    summary: input.summary,
    actorEmail: input.actorEmail,
    actorName: input.actorName,
    href: input.href,
    read: input.read ?? false,
    date: todayLocal(),
    createdAt,
    sourceId: input.sourceId,
    meta: input.meta,
  };
  const saved = await saveEntry(ADMIN_ACTIVITY_OWNER, 'notes', payload);
  return toInboxItem(saved);
}

export async function markActivityRead(id: string): Promise<boolean> {
  const rows = await listEntries<AdminActivityPayload>(ADMIN_ACTIVITY_OWNER, 'notes', {
    order: 'desc',
    limit: 200,
  });
  const row = rows.find((item) => item.id === id);
  if (!row || !isAdminActivityPayload(row.payload) || row.payload.read) return false;
  await updateEntry(ADMIN_ACTIVITY_OWNER, 'notes', id, { ...row.payload, read: true });
  return true;
}

export async function markActivitiesReadBySourcePrefix(prefix: string): Promise<number> {
  const rows = await listEntries<AdminActivityPayload>(ADMIN_ACTIVITY_OWNER, 'notes', {
    order: 'desc',
    limit: 200,
  });
  let changed = 0;
  for (const row of rows) {
    if (!isAdminActivityPayload(row.payload) || row.payload.read) continue;
    if (!row.payload.sourceId.startsWith(prefix)) continue;
    await updateEntry(ADMIN_ACTIVITY_OWNER, 'notes', row.id, { ...row.payload, read: true });
    changed += 1;
  }
  return changed;
}

export async function markAllActivitiesRead(): Promise<number> {
  const rows = await listEntries<AdminActivityPayload>(ADMIN_ACTIVITY_OWNER, 'notes', {
    order: 'desc',
    limit: 200,
  });
  let changed = 0;
  for (const row of rows) {
    if (!isAdminActivityPayload(row.payload) || row.payload.read) continue;
    await updateEntry(ADMIN_ACTIVITY_OWNER, 'notes', row.id, { ...row.payload, read: true });
    changed += 1;
  }
  return changed;
}

export async function deleteActivitiesBySourceId(sourceId: string): Promise<number> {
  if (!sourceId) return 0;
  const rows = await listEntries<AdminActivityPayload>(ADMIN_ACTIVITY_OWNER, 'notes', {
    order: 'desc',
    limit: 200,
  });
  let changed = 0;
  for (const row of rows) {
    if (!isAdminActivityPayload(row.payload)) continue;
    if (row.payload.sourceId !== sourceId) continue;
    if (await deleteEntry(ADMIN_ACTIVITY_OWNER, 'notes', row.id)) changed += 1;
  }
  return changed;
}
