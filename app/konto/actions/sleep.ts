'use server';
import { revalidatePath } from 'next/cache';
import { SleepEntrySchema, type SleepEntry } from '@/lib/schemas/konto';
import { toLocalIsoDate } from '@/lib/yullfit/utils';
import { deleteEntry, listEntries, saveEntry } from '@/lib/db';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';

export async function saveSleep(_prev: unknown, form: FormData) {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  const data = {
    date: String(form.get('date')),
    durationMin: Number(form.get('durationMin')),
    rating: Number(form.get('rating')),
  };
  const parsed = SleepEntrySchema.safeParse(data);
  if (!parsed.success) return { ok: false, issues: parsed.error.flatten() } as const;
  await saveEntry(userId, 'sleep', parsed.data);
  revalidatePath('/konto/sen');
  revalidatePath('/konto'); // dashboard
  return { ok: true } as const;
}

export async function listRecentSleepEntries(days = 14) {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - (days - 1));
  const from = toLocalIsoDate(start);
  const to = toLocalIsoDate(end);
  const rows = await listEntries<SleepEntry>(userId, 'sleep', { from, to, order: 'desc' });
  return rows;
}

export async function getSleepStats(days = 14) {
  const rows = await listRecentSleepEntries(days);
  if (!rows.length) return { avgDurationMin: 0, avgRating: 0 } as const;
  let totalMin = 0;
  let totalRating = 0;
  let count = 0;
  for (const r of rows) {
    const d = r.payload as SleepEntry;
    if (typeof d.durationMin === 'number') totalMin += d.durationMin;
    if (typeof d.rating === 'number') totalRating += d.rating;
    count += 1;
  }
  const avgDurationMin = Math.round(totalMin / Math.max(1, count));
  const avgRating = Number((totalRating / Math.max(1, count)).toFixed(1));
  return { avgDurationMin, avgRating } as const;
}

export async function deleteSleep(_prev: unknown, form: FormData) {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  const id = String(form.get('id') ?? '');
  if (!id) return { ok: false, error: 'missing-id' } as const;
  const ok = await deleteEntry(userId, 'sleep', id);
  revalidatePath('/konto/sen');
  revalidatePath('/konto');
  return { ok } as const;
}


