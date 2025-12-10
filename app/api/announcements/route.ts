import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';
import { listEntries } from '@/lib/db';

type CoachMessage = { id: string; date: string; from: 'coach' | 'user'; text: string };
type TrainingPlan = { id: string; date: string; title?: string };

export async function GET() {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? 'demo';

  const [chat, trainings] = await Promise.all([
    listEntries<CoachMessage>(userId, 'chat', { order: 'desc', limit: 10 }),
    listEntries<TrainingPlan>(userId, 'trainings', { order: 'desc', limit: 10 }),
  ]);

  const coachMsgs = chat.filter((r) => (r.payload.from === 'coach'))
    .map((r) => ({ id: `msg_${r.id}`, type: 'message' as const, date: r.date, summary: r.payload.text }));

  const plans = trainings
    .map((t) => ({ id: `plan_${t.id}`, type: 'training' as const, date: t.date, summary: `Plan: ${t.payload.title ?? 'Trening'}` }));

  const items = [...coachMsgs, ...plans]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, 6);

  return NextResponse.json({ items });
}

export const dynamic = 'force-dynamic';


