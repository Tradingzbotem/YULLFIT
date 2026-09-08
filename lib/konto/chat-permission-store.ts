import { deleteEntry, listEntries, saveEntry } from '@/lib/db';
import { todayLocal } from '@/lib/calendar';
import type { ChatPermission } from '@/lib/schemas/konto';

const CHAT_PERMISSION_KIND = 'chat_permission';

export async function getChatPermission(email: string): Promise<boolean> {
  const rows = await listEntries<{ kind?: string; enabled?: boolean }>(email, 'relations', {
    order: 'desc',
    limit: 40,
  });
  return rows.some((row) => row.payload?.kind === CHAT_PERMISSION_KIND && row.payload.enabled === true);
}

export async function setChatPermission(email: string, enabled: boolean): Promise<void> {
  const rows = await listEntries<{ kind?: string }>(email, 'relations', { order: 'desc', limit: 40 });
  for (const row of rows) {
    if (row.payload?.kind === CHAT_PERMISSION_KIND) {
      await deleteEntry(email, 'relations', row.id);
    }
  }
  const payload: ChatPermission = {
    kind: CHAT_PERMISSION_KIND,
    enabled,
    date: todayLocal(),
  };
  await saveEntry(email, 'relations', payload);
}

export async function listChatPermissions(emails: string[]): Promise<Map<string, boolean>> {
  const map = new Map<string, boolean>();
  await Promise.all(
    emails.map(async (email) => {
      map.set(email, await getChatPermission(email));
    }),
  );
  return map;
}
