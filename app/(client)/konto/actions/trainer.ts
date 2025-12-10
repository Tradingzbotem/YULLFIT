'use server';
import { revalidatePath } from 'next/cache';
import { listEntries, saveEntry, listUsers } from '@/lib/db';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie, isAdminEmail } from '@/lib/yullfit/utils';
import { TrainingPlanSchema, type Message } from '@/lib/schemas/konto';

export async function listChat(limit = 50) {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  return listEntries<Message>(userId, 'chat', { order: 'desc', limit });
}

export async function sendMessage(_prev: unknown, form: FormData) {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';
  const text = String(form.get('text') ?? '').trim();
  if (!text) return { ok: false, issues: { formErrors: ['Pusty tekst'] } } as const;

  const msg = { id: `u_${Date.now()}`, date: new Date().toISOString().slice(0, 10), from: 'user' as const, text };
  await saveEntry(userId, 'chat', msg);

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (token && chatId) {
    try {
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text }),
      });
    } catch { }
  }

  revalidatePath('/konto/trener');
  revalidatePath('/konto');
  return { ok: true } as const;
}

// --- Coach admin helpers ---
export async function listClients() {
  // For MVP: treat any user that has at least one 'days' or 'measures' record as a client
  const fromDays = await listUsers('days');
  const fromMeasures = await listUsers('measures');
  const unique = Array.from(new Set([...fromDays, ...fromMeasures])).filter(Boolean);
  return unique;
}

export async function linkClient(_form: FormData): Promise<void> {
  // Placeholder to support explicit linking later; no-op for MVP
}

export async function coachSendMessage(form: FormData): Promise<void> {
  const cookie = await cookies();
  const currentEmail = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? '';
  if (!isAdminEmail(currentEmail)) return;
  const clientEmail = String(form.get('clientEmail') ?? '').trim();
  const text = String(form.get('text') ?? '').trim();
  if (!clientEmail || !text) return;
  // In a real app, clientId would be resolved from email; here we use email as user_id subset via namespacing
  const userId = clientEmail;
  const msg = { id: `c_${Date.now()}`, date: new Date().toISOString().slice(0, 10), from: 'coach' as const, text };
  await saveEntry(userId, 'chat', msg);
  // Invalidate caches for both client and admin views
  revalidatePath('/konto/trener');
  revalidatePath('/konto');
  revalidatePath('/admin');
}

export async function coachPushPlan(form: FormData): Promise<void> {
  const cookie = await cookies();
  const currentEmail = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? '';
  if (!isAdminEmail(currentEmail)) return;
  const clientEmail = String(form.get('clientEmail') ?? '').trim();
  const json = String(form.get('json') ?? '');
  if (!clientEmail || !json) return;
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    return;
  }
  const parsed = TrainingPlanSchema.safeParse(data);
  if (!parsed.success) return;
  const userId = clientEmail;
  await saveEntry(userId, 'trainings', parsed.data);
  // Invalidate caches so the client sees the plan immediately
  revalidatePath('/konto/trening');
  revalidatePath('/konto');
  revalidatePath('/admin');
}

export async function adminListClientChat(clientEmail: string, limit = 50) {
  const cookie = await cookies();
  const currentEmail = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? '';
  if (!isAdminEmail(currentEmail)) return [] as Awaited<ReturnType<typeof listEntries>>;
  if (!clientEmail) return [] as Awaited<ReturnType<typeof listEntries>>;
  return listEntries(clientEmail, 'chat', { order: 'desc', limit });
}

export async function adminListClientMeasures(clientEmail: string, limit = 20) {
  const cookie = await cookies();
  const currentEmail = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? '';
  if (!isAdminEmail(currentEmail)) return [] as Awaited<ReturnType<typeof listEntries>>;
  if (!clientEmail) return [] as Awaited<ReturnType<typeof listEntries>>;
  return listEntries(clientEmail, 'measures', { order: 'desc', limit });
}

export async function adminListClientWater(clientEmail: string, from?: string, to?: string, limit = 50) {
  const cookie = await cookies();
  const currentEmail = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? '';
  if (!isAdminEmail(currentEmail)) return [] as Awaited<ReturnType<typeof listEntries>>;
  if (!clientEmail) return [] as Awaited<ReturnType<typeof listEntries>>;
  return listEntries(clientEmail, 'water', { order: 'desc', from, to, limit });
}

export async function adminListClientGoals(clientEmail: string, from?: string, to?: string, limit = 50) {
  const cookie = await cookies();
  const currentEmail = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? '';
  if (!isAdminEmail(currentEmail)) return [] as Awaited<ReturnType<typeof listEntries>>;
  if (!clientEmail) return [] as Awaited<ReturnType<typeof listEntries>>;
  return listEntries(clientEmail, 'goals', { order: 'desc', from, to, limit });
}

export async function adminListClientTrainings(clientEmail: string, from?: string, to?: string, limit = 50) {
  const cookie = await cookies();
  const currentEmail = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? '';
  if (!isAdminEmail(currentEmail)) return [] as Awaited<ReturnType<typeof listEntries>>;
  if (!clientEmail) return [] as Awaited<ReturnType<typeof listEntries>>;
  return listEntries(clientEmail, 'trainings', { order: 'desc', from, to, limit });
}

// Admin: add water/measures/notes for a client
export async function adminAddWater(_prev: unknown, form: FormData) {
  const cookie = await cookies();
  const currentEmail = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? '';
  if (!isAdminEmail(currentEmail)) return { ok: false as const };
  const clientEmail = String(form.get('clientEmail') ?? '').trim();
  const date = String(form.get('date') ?? '').slice(0, 10);
  const ml = Number(form.get('ml') ?? 0);
  if (!clientEmail || !date || !Number.isFinite(ml)) return { ok: false as const };
  await saveEntry(clientEmail, 'water', { date, ml });
  revalidatePath('/admin');
  return { ok: true as const };
}

export async function adminAddNote(_prev: unknown, form: FormData) {
  const cookie = await cookies();
  const currentEmail = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? '';
  if (!isAdminEmail(currentEmail)) return { ok: false as const };
  const clientEmail = String(form.get('clientEmail') ?? '').trim();
  const date = String(form.get('date') ?? '').slice(0, 10);
  const text = String(form.get('text') ?? '').trim();
  if (!clientEmail || !date || !text) return { ok: false as const };
  await saveEntry(clientEmail, 'notes', { date, text });
  revalidatePath('/admin');
  // CLIENT NOTICE: revalidate client endpoints that may show the latest notice
  // TODO: consider tag-based revalidation to refresh the notice banner instantly
  revalidatePath('/konto');
  return { ok: true as const };
}

// Admin: unlock/lock certificate access for a client
export async function adminSetCertificateUnlock(_prev: unknown, form: FormData) {
  const cookie = await cookies();
  const currentEmail = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? '';
  if (!isAdminEmail(currentEmail)) return { ok: false as const };
  const clientEmail = String(form.get('clientEmail') ?? '').trim();
  const unlocked = String(form.get('unlocked') ?? 'true') === 'true';
  if (!clientEmail) return { ok: false as const };
  const today = new Date().toISOString().slice(0, 10);
  await saveEntry(clientEmail, 'relations', { date: today, type: 'certificate_unlock', unlocked });
  revalidatePath('/admin');
  revalidatePath('/konto/certyfikat');
  revalidatePath('/konto');
  return { ok: true as const };
}


