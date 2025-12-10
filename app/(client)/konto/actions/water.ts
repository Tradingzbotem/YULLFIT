'use server';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';
import { WaterEntrySchema, type WaterEntry } from '@/lib/schemas/konto';
import { listEntries, saveEntry, deleteEntry } from '@/lib/db';

export async function listWater(from?: string, to?: string) {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  return listEntries<WaterEntry>(userId, 'water', { from, to, order: 'desc' });
}

export async function saveWater(_prev: unknown, form: FormData) {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  const data = { date: String(form.get('date')), ml: Number(form.get('ml') ?? 0) };
  const parsed = WaterEntrySchema.safeParse(data);
  if (!parsed.success) return { ok: false, issues: parsed.error.flatten() } as const;
  await saveEntry(userId, 'water', parsed.data);
  revalidatePath('/konto/woda');
  revalidatePath('/konto');
  return { ok: true } as const;
}

// Direct server action for <form action={saveWaterAction}> usage
export async function saveWaterAction(form: FormData) {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  const data = { date: String(form.get('date')), ml: Number(form.get('ml') ?? 0) };
  const parsed = WaterEntrySchema.safeParse(data);
  if (!parsed.success) return;
  await saveEntry(userId, 'water', parsed.data);
  revalidatePath('/konto/woda');
  revalidatePath('/konto');
}

// Undo: add a negative water entry equal to last added amount for the day
export async function undoLastWater(form: FormData) {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  const date = String(form.get('date'));
  const lastMl = Number(form.get('lastMl') ?? 0);
  if (!date || !Number.isFinite(lastMl) || lastMl <= 0) return;
  const parsed = WaterEntrySchema.safeParse({ date, ml: -lastMl });
  if (!parsed.success) return;
  await saveEntry(userId, 'water', parsed.data);
  revalidatePath('/konto/woda');
  revalidatePath('/konto');
}

export async function deleteWaterAction(form: FormData) {
  const id = String(form.get('id') ?? '');
  if (!id) return;
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  await deleteEntry(userId, 'water', id);
  revalidatePath('/konto/woda');
  revalidatePath('/konto');
}


