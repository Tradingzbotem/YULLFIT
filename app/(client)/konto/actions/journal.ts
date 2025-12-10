'use server';
import { revalidatePath } from 'next/cache';
import { NoteEntrySchema, type NoteEntry } from '@/lib/schemas/konto';
import { listEntries, saveEntry } from '@/lib/db';

export async function saveNote(_prev: unknown, form: FormData) {
  const userId = 'demo';
  const data = {
    date: String(form.get('date')),
    text: String(form.get('text') ?? ''),
  };
  const parsed = NoteEntrySchema.safeParse(data);
  if (!parsed.success) return { ok: false, issues: parsed.error.flatten() } as const;
  await saveEntry(userId, 'notes', parsed.data);
  revalidatePath('/konto/dziennik');
  revalidatePath('/konto');
  return { ok: true } as const;
}

export async function listNotes(date?: string) {
  const userId = 'demo';
  const from = date ?? undefined;
  const to = date ?? undefined;
  const rows = await listEntries<NoteEntry>(userId, 'notes', { from, to, order: 'desc' });
  return rows;
}


