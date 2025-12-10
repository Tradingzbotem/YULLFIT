'use server';
import { revalidatePath } from 'next/cache';
import { TrainingPlanSchema, type TrainingPlan, type TrainingBlock } from '@/lib/schemas/konto';
import { listEntries, saveEntry } from '@/lib/db';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';

export async function listPlans(from?: string, to?: string) {
  const cookieStore = await cookies();
  const userId = getSessionEmailFromCookie(cookieStore.get('session')?.value ?? '') ?? 'demo';
  return listEntries<TrainingPlan>(userId, 'trainings', { from, to, order: 'desc' });
}

export async function savePlan(_prev: unknown, form: FormData) {
  const cookieStore = await cookies();
  const userId = getSessionEmailFromCookie(cookieStore.get('session')?.value ?? '') ?? 'demo';
  const json = String(form.get('json') ?? '');
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    return { ok: false, issues: { formErrors: ['Nieprawidłowy JSON'] } } as const;
  }
  const parsed = TrainingPlanSchema.safeParse(data);
  if (!parsed.success) return { ok: false, issues: parsed.error.flatten() } as const;
  await saveEntry(userId, 'trainings', parsed.data);
  revalidatePath('/konto/trening');
  revalidatePath('/konto');
  return { ok: true } as const;
}

export async function toggleBlockDone(planId: string, blockIndex: number, done: boolean) {
  const cookieStore = await cookies();
  const userId = getSessionEmailFromCookie(cookieStore.get('session')?.value ?? '') ?? 'demo';
  // naive approach: append an update record that references planId and blockIndex
  const update: TrainingPlan = { id: planId, date: new Date().toISOString().slice(0, 10), title: 'update', blocks: [{ name: `#toggle:${blockIndex}`, sets: 0, reps: '', done }] as unknown as TrainingBlock[] } as unknown as TrainingPlan;
  await saveEntry(userId, 'trainings', update);
  revalidatePath('/konto/trening');
  revalidatePath('/konto');
  return { ok: true } as const;
}


