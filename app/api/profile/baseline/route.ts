import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { saveEntry } from '@/lib/db';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';

type BaselineBody = {
  weightKg?: number;
  waistCm?: number;
  hipsCm?: number;
  chestCm?: number;
  trainingAgeYears?: number;
  goal?: 'lose_weight' | 'gain_weight' | 'build_muscle' | 'recompose' | 'other';
  bio?: string;
};

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as BaselineBody;
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '');
  if (!userId) {
    return NextResponse.json({ ok: false, error: 'Brak sesji' }, { status: 401 });
  }

  const { weightKg, waistCm, hipsCm, chestCm, trainingAgeYears, goal, bio } = body;
  function numOk(v: unknown, min: number, max: number) {
    return typeof v === 'number' && isFinite(v) && v >= min && v <= max;
  }
  if (!numOk(weightKg, 20, 400)) return NextResponse.json({ ok: false, error: 'Nieprawidłowa waga' }, { status: 400 });
  if (!numOk(waistCm, 30, 250)) return NextResponse.json({ ok: false, error: 'Nieprawidłowa talia' }, { status: 400 });
  if (!numOk(hipsCm, 30, 250)) return NextResponse.json({ ok: false, error: 'Nieprawidłowe biodra' }, { status: 400 });
  if (!numOk(chestCm, 30, 250)) return NextResponse.json({ ok: false, error: 'Nieprawidłowa klatka piersiowa' }, { status: 400 });
  if (!numOk(trainingAgeYears, 0, 60)) return NextResponse.json({ ok: false, error: 'Nieprawidłowy staż' }, { status: 400 });
  if (!goal) return NextResponse.json({ ok: false, error: 'Wybierz cel' }, { status: 400 });
  if (typeof bio !== 'string' || bio.trim().length < 10) return NextResponse.json({ ok: false, error: 'Napisz krótki opis' }, { status: 400 });

  // Save into measures table with a tag 'baseline'
  const payload = {
    weightKg,
    waistCm,
    hipsCm,
    chestCm,
    trainingAgeYears,
    goal,
    bio: bio.trim(),
    baseline: true,
  };
  await saveEntry(userId, 'measures', { ...payload, date: new Date().toISOString().slice(0, 10) });
  return NextResponse.json({ ok: true });
}


