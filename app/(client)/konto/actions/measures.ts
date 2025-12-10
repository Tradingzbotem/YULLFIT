'use server';
import { revalidatePath } from 'next/cache';
import { MeasureEntrySchema, type MeasureEntry } from '@/lib/schemas/konto';
import { listEntries, saveEntry } from '@/lib/db';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';

export async function listMeasures(limit = 10) {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  return listEntries<MeasureEntry>(userId, 'measures', { order: 'desc', limit });
}

export async function saveMeasure(_prev: unknown, form: FormData) {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  const toNumber = (v: FormDataEntryValue | null): number | undefined => {
    const raw = String(v ?? '').trim();
    if (!raw) return undefined;
    const normalized = raw.replace(',', '.');
    const n = Number(normalized);
    return Number.isFinite(n) ? n : undefined;
  };

  const data = {
    date: String(form.get('date') ?? new Date().toISOString().slice(0, 10)),
    weightKg: toNumber(form.get('weightKg')),
    waistCm: toNumber(form.get('waistCm')),
    hipsCm: toNumber(form.get('hipsCm')),
    chestCm: toNumber(form.get('chestCm')),
    squatKg: toNumber(form.get('squatKg')),
    benchKg: toNumber(form.get('benchKg')),
    deadliftKg: toNumber(form.get('deadliftKg')),
    run5kMin: toNumber(form.get('run5kMin')),
    run10kMin: toNumber(form.get('run10kMin')),
    runCooperM: toNumber(form.get('runCooperM')),
  };
  const parsed = MeasureEntrySchema.safeParse(data);
  if (!parsed.success) return { ok: false, issues: parsed.error.flatten() } as const;
  await saveEntry(userId, 'measures', parsed.data);
  revalidatePath('/konto/pomiary');
  revalidatePath('/konto');
  return { ok: true } as const;
}


