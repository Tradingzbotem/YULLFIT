'use server';
import { revalidatePath } from 'next/cache';
import { GoalPlanSchema, type GoalPlan } from '@/lib/schemas/konto';
import { listEntries, saveEntry } from '@/lib/db';

export async function listGoals() {
  const userId = 'demo';
  return listEntries<GoalPlan>(userId, 'goals', { order: 'desc' });
}

export async function saveGoal(_prev: unknown, form: FormData) {
  const userId = 'demo';
  const data = {
    id: String(form.get('id') ?? ''),
    title: String(form.get('title') ?? ''),
    from: String(form.get('from') ?? ''),
    to: String(form.get('to') ?? ''),
    notes: form.get('notes') ? String(form.get('notes')) : undefined,
    status: (String(form.get('status') ?? 'active') as 'active' | 'done'),
  };
  const parsed = GoalPlanSchema.safeParse(data);
  if (!parsed.success) return { ok: false, issues: parsed.error.flatten() } as const;
  await saveEntry(userId, 'goals', parsed.data);
  revalidatePath('/konto/cele');
  revalidatePath('/konto');
  return { ok: true } as const;
}


