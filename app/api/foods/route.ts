import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';
import { deleteEntry, listEntries, saveEntry } from '@/lib/db';
import { isValidDateString } from '@/lib/calendar';
import type { NutritionDiaryPayload } from '@/lib/foods/diary';
import {
  dayTotalsFromMeals,
  normalizeDiaryMeals,
  toNutritionDayView,
  type NutritionDayView,
} from '@/lib/foods/diary';
import { DiaryMealsSchema, NutritionDiarySchema } from '@/lib/schemas/konto';

function sessionUserId(cookieValue?: string) {
  return getSessionEmailFromCookie(cookieValue ?? '') ?? 'demo';
}

function latestDayByDate(rows: Array<{ date: string; payload: unknown }>): NutritionDayView[] {
  const seen = new Set<string>();
  const days: NutritionDayView[] = [];
  for (const row of rows) {
    if (seen.has(row.date)) continue;
    seen.add(row.date);
    const payloadDate =
      row.payload && typeof row.payload === 'object' && typeof (row.payload as NutritionDiaryPayload).date === 'string'
        ? (row.payload as NutritionDiaryPayload).date
        : row.date;
    days.push(toNutritionDayView(isValidDateString(payloadDate) ? payloadDate : row.date, row.payload));
  }
  return days;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get('date') ?? undefined;
  const from = searchParams.get('from') ?? date ?? undefined;
  const to = searchParams.get('to') ?? date ?? undefined;
  const cookie = await cookies();
  const userId = sessionUserId(cookie.get('session')?.value);

  if (date && !isValidDateString(date)) {
    return NextResponse.json({ ok: false, error: 'Invalid date' }, { status: 400 });
  }

  const rows = await listEntries<unknown>(userId, 'foods', { from, to, order: 'desc' });
  const days = latestDayByDate(rows);

  if (date) {
    return NextResponse.json({ day: days.find((day) => day.date === date) ?? null });
  }

  return NextResponse.json({ days });
}

export async function PUT(req: Request) {
  const cookie = await cookies();
  const userId = sessionUserId(cookie.get('session')?.value);
  const body = await req.json().catch(() => ({}));
  const date = typeof body.date === 'string' ? body.date : '';
  const mealsParsed = DiaryMealsSchema.safeParse(normalizeDiaryMeals(body.meals));

  if (!isValidDateString(date) || !mealsParsed.success) {
    return NextResponse.json({ ok: false, error: 'Invalid payload' }, { status: 400 });
  }

  const payload = NutritionDiarySchema.parse({
    kind: 'nutrition_diary',
    date,
    meals: mealsParsed.data,
    totals: dayTotalsFromMeals(mealsParsed.data),
  });

  const existing = await listEntries<unknown>(userId, 'foods', { from: date, to: date });
  for (const row of existing) {
    await deleteEntry(userId, 'foods', row.id);
  }

  await saveEntry(userId, 'foods', payload);
  return NextResponse.json({ ok: true, day: toNutritionDayView(date, payload) });
}
