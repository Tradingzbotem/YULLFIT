import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie, isAdminEmail } from '@/lib/yullfit/utils';
import { listEntries, type DbRecord } from '@/lib/db';
import { prisma } from '@/lib/prisma';

type OverviewResponse = {
  profile: {
    id: string;
    email: string;
    name?: string | null;
    registeredAt: string; // ISO
    about?: string | null;
  };
  lastMeasurement?: {
    date: string;
    weight?: number | null;
    waist?: number | null;
    hips?: number | null;
    chest?: number | null;
  };
  timeline: Array<{
    date: string; // YYYY-MM-DD
    items: Array<{ time: string; type: 'measurement' | 'note' | 'plan' | 'diet' | 'message' | 'other'; text: string }>;
  }>;
};

function isoToday(): string {
  const now = new Date();
  return now.toISOString();
}

function toYmd(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function daysAgoYmd(days: number): string {
  const now = new Date();
  now.setUTCDate(now.getUTCDate() - days);
  return toYmd(now);
}

export async function GET(_req: Request, ctx: { params: Promise<{ userId: string }> }) {
  // ADMIN OVERVIEW: Secure admin-only aggregation endpoint
  const cookieStore = await cookies();
  const session = cookieStore.get('session')?.value ?? '';
  const requester = getSessionEmailFromCookie(session);
  if (!isAdminEmail(requester ?? '')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const url = new URL(_req.url);
  const fromParam = url.searchParams.get('from') ?? undefined; // YYYY-MM-DD
  const limitParam = url.searchParams.get('limit');
  const limitDays = Math.max(1, Math.min(365, Number(limitParam) || 30));
  const fromYmd = fromParam ?? daysAgoYmd(limitDays - 1);

  const { userId: rawUserId } = await ctx.params;
  const userId = decodeURIComponent(rawUserId);

  // Fetch records in parallel
  const [measures, notes, trainings, chat] = await Promise.all([
    listEntries<{ weightKg?: number; waistCm?: number; hipsCm?: number; chestCm?: number; bio?: string; about?: string; experience?: string }>(userId, 'measures', { order: 'desc' }),
    listEntries<{ text: string }>(userId, 'notes', { order: 'desc', from: fromYmd }),
    listEntries<{ id: string; date: string; title?: string }>(userId, 'trainings', { order: 'desc', from: fromYmd }),
    listEntries<{ id?: string; date: string; from: 'coach' | 'user'; text: string }>(userId, 'chat', { order: 'desc', from: fromYmd }),
  ]);

  // Profile via Prisma when available; fallback to best-effort
  let registeredAtIso: string | null = null;
  let name: string | null = null;
  try {
    const u = await prisma.user.findUnique({ where: { email: userId } });
    if (u) {
      registeredAtIso = u.createdAt.toISOString();
      name = u.name ?? null;
    }
  } catch { /* ignore, Prisma optional */ }

  // Fallback registeredAt: earliest created_at among any records
  if (!registeredAtIso) {
    const all: Array<DbRecord> = [...measures, ...notes, ...trainings, ...chat] as unknown as Array<DbRecord>;
    const earliest = all.reduce<string | null>((acc, r) => {
      const ts = r.created_at;
      if (!acc) return ts;
      return ts < acc ? ts : acc;
    }, null);
    registeredAtIso = earliest ?? isoToday();
  }

  // About/experience from latest measures or profile payloads
  const latestMeasures = measures[0];
  const about: string | null = (latestMeasures?.payload?.bio as string | undefined)
    ?? (latestMeasures?.payload?.about as string | undefined)
    ?? (latestMeasures?.payload?.experience as string | undefined)
    ?? null;

  // Last measurement
  const lm = latestMeasures
    ? {
      date: latestMeasures.date,
      weight: typeof latestMeasures.payload?.weightKg === 'number' ? latestMeasures.payload.weightKg : null,
      waist: typeof latestMeasures.payload?.waistCm === 'number' ? latestMeasures.payload.waistCm : null,
      hips: typeof latestMeasures.payload?.hipsCm === 'number' ? latestMeasures.payload.hipsCm : null,
      chest: typeof latestMeasures.payload?.chestCm === 'number' ? latestMeasures.payload.chestCm : null,
    }
    : undefined;

  // Timeline items aggregation
  type Item = { date: string; time: string; type: 'measurement' | 'note' | 'plan' | 'diet' | 'message' | 'other'; text: string };
  const items: Item[] = [];

  for (const r of measures) {
    if (r.date < fromYmd) continue;
    const weight = (r.payload?.weightKg ?? null) as number | null;
    const waist = (r.payload?.waistCm ?? null) as number | null;
    const hips = (r.payload?.hipsCm ?? null) as number | null;
    const parts: string[] = [];
    if (typeof weight === 'number') parts.push(`waga ${weight} kg`);
    if (typeof waist === 'number') parts.push(`pas ${waist} cm`);
    if (typeof hips === 'number') parts.push(`biodra ${hips} cm`);
    const chest = (r.payload?.chestCm ?? null) as number | null;
    if (typeof chest === 'number') parts.push(`klatka ${chest} cm`);
    items.push({ date: r.date, time: r.created_at.slice(11, 16), type: 'measurement', text: parts.length ? `Dodano pomiar: ${parts.join(', ')}` : 'Dodano pomiar' });
  }

  for (const r of notes) {
    items.push({ date: r.date, time: r.created_at.slice(11, 16), type: 'note', text: r.payload.text });
  }

  for (const r of trainings) {
    const title = (r.payload?.title as string | undefined) ?? 'Plan treningowy';
    items.push({ date: r.date, time: r.created_at.slice(11, 16), type: 'plan', text: `Wysłano plan: ${title}` });
  }

  for (const r of chat) {
    const who = (r.payload?.from as 'coach' | 'user') === 'coach' ? 'Admin' : 'Klient';
    const text = (r.payload?.text as string) ?? '';
    items.push({ date: r.date, time: r.created_at.slice(11, 16), type: 'message', text: `${who}: ${text}` });
  }

  // Group by date and enforce date pagination by latest N days
  const byDate = new Map<string, Item[]>();
  for (const it of items) {
    if (!byDate.has(it.date)) byDate.set(it.date, []);
    byDate.get(it.date)!.push(it);
  }
  const sortedDates = Array.from(byDate.keys()).sort((a, b) => (a < b ? 1 : a > b ? -1 : 0)).slice(0, limitDays);
  const timeline = sortedDates.map((d) => ({
    date: d,
    items: (byDate.get(d) ?? []).sort((a, b) => (a.time < b.time ? 1 : a.time > b.time ? -1 : 0)),
  }));

  const body: OverviewResponse = {
    profile: {
      id: userId,
      email: userId,
      name,
      registeredAt: registeredAtIso,
      about,
    },
    lastMeasurement: lm,
    timeline,
  };

  return NextResponse.json(body);
}

export const dynamic = 'force-dynamic';



