'use server';
import { revalidatePath } from 'next/cache';
import { FoodEntrySchema, type FoodEntry } from '@/lib/schemas/konto';
import { deleteEntry, listEntries, saveEntry } from '@/lib/db';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';

export async function listFood(date?: string) {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  return listEntries<FoodEntry>(userId, 'foods', { from: date, to: date, order: 'desc' });
}

export async function saveFoodEntry(_prev: unknown, form: FormData) {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  const data = {
    date: String(form.get('date')),
    items: [{
      name: String(form.get('name') ?? ''),
      kcal: Number(form.get('kcal') ?? 0),
      protein: Number(form.get('protein') ?? 0),
      carbs: Number(form.get('carbs') ?? 0),
      fat: Number(form.get('fat') ?? 0),
      sugars: Number(form.get('sugars') ?? 0),
    }],
  };
  const parsed = FoodEntrySchema.safeParse(data);
  if (!parsed.success) return { ok: false, issues: parsed.error.flatten() } as const;
  await saveEntry(userId, 'foods', parsed.data);
  revalidatePath('/konto/odzywianie');
  revalidatePath('/konto');
  return { ok: true } as const;
}

// Delete by record id (each record holds one item in our usage)
export async function deleteFoodEntryAction(form: FormData) {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  const id = String(form.get('id') ?? '');
  if (!id) return { ok: false } as const;
  await deleteEntry(userId, 'foods', id);
  revalidatePath('/konto/odzywianie');
  revalidatePath('/konto');
  return { ok: true } as const;
}


