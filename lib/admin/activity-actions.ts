'use server';

import { revalidatePath } from 'next/cache';
import type { AdminActivityPayload, AdminInboxItem } from '@/lib/admin/activity-model';
import {
  deleteActivitiesBySourceId as persistDeleteActivitiesBySourceId,
  logAdminActivity as persistAdminActivity,
  markActivitiesReadBySourcePrefix as persistActivitiesReadBySourcePrefix,
  markActivityRead as persistActivityRead,
  markAllActivitiesRead as persistAllActivitiesRead,
} from '@/lib/admin/activity-store';

function revalidateAdminActivitySurfaces() {
  revalidatePath('/admin');
  revalidatePath('/admin/aktywnosc');
  revalidatePath('/admin/wiadomosci');
  revalidatePath('/admin/klienci/wiadomosci');
  revalidatePath('/admin/klienci');
  revalidatePath('/admin/wymiary');
  revalidatePath('/admin/zdjecia');
  revalidatePath('/admin/cele');
  revalidatePath('/admin/kalendarz');
  revalidatePath('/admin/moj-kalendarz');
  revalidatePath('/admin/terminy');
}

function revalidateAfterMutation() {
  try {
    revalidateAdminActivitySurfaces();
  } catch {
    /* revalidate is best-effort from API routes */
  }
}

export async function logAdminActivity(
  input: Omit<AdminActivityPayload, 'kind' | 'read' | 'date' | 'createdAt'> & {
    read?: boolean;
    createdAt?: string;
  },
): Promise<AdminInboxItem> {
  const saved = await persistAdminActivity(input);
  revalidateAfterMutation();
  return saved;
}

export async function markActivityRead(id: string): Promise<boolean> {
  const changed = await persistActivityRead(id);
  if (changed) revalidateAfterMutation();
  return changed;
}

export async function markActivitiesReadBySourcePrefix(prefix: string): Promise<number> {
  const changed = await persistActivitiesReadBySourcePrefix(prefix);
  if (changed) revalidateAfterMutation();
  return changed;
}

export async function markAllActivitiesRead(): Promise<number> {
  const changed = await persistAllActivitiesRead();
  if (changed) revalidateAfterMutation();
  return changed;
}

export async function deleteActivitiesBySourceId(sourceId: string): Promise<number> {
  const changed = await persistDeleteActivitiesBySourceId(sourceId);
  if (changed) revalidateAfterMutation();
  return changed;
}
