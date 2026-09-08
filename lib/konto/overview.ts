import { listEntries } from '@/lib/db';
import { kcalFromFoodPayload } from '@/lib/foods/diary';

export type Overview = {
  sleepAvgMin7d: number;
  sleepAvgRating7d: number;
  kcal7d: Array<{ date: string; total: number }>;
  water7d: Array<{ date: string; ml: number }>;
  lastWeight?: number;
  activeGoals: number;
  hasBaseline: boolean;
};

export async function getOverview(userId: string): Promise<Overview> {
  const today = new Date();
  const dates: string[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - i);
    dates.push(d.toISOString().slice(0, 10));
  }
  const from = dates[0];
  const to = dates[dates.length - 1];

  const [sleep, foods, water, measures, goals] = await Promise.all([
    listEntries<{ durationMin: number; rating: number }>(userId, 'sleep', { from, to }),
    listEntries<unknown>(userId, 'foods', { from, to }),
    listEntries<{ ml: number }>(userId, 'water', { from, to }),
    listEntries<{ weightKg?: number; waistCm?: number; hipsCm?: number; chestCm?: number; trainingAgeYears?: number; goal?: string; bio?: string; baseline?: boolean }>(userId, 'measures', { limit: 3 }),
    listEntries<{ status: 'active' | 'done' }>(userId, 'goals', {}),
  ]);

  const sleepAvgMin7d = sleep.length ? Math.round(sleep.reduce((a, r) => a + (r.payload.durationMin ?? 0), 0) / sleep.length) : 0;
  const sleepAvgRating7d = sleep.length ? Math.round(sleep.reduce((a, r) => a + (r.payload.rating ?? 0), 0) / sleep.length) : 0;

  const kcalByDay = new Map<string, number>();
  for (const d of dates) kcalByDay.set(d, 0);
  const seenFoodDays = new Set<string>();
  for (const r of foods) {
    if (seenFoodDays.has(r.date)) continue;
    seenFoodDays.add(r.date);
    kcalByDay.set(r.date, kcalFromFoodPayload(r.payload));
  }
  const kcal7d = dates.map((d) => ({ date: d, total: kcalByDay.get(d) ?? 0 }));

  const waterByDay = new Map<string, number>();
  for (const d of dates) waterByDay.set(d, 0);
  for (const r of water) waterByDay.set(r.date, (waterByDay.get(r.date) ?? 0) + Number(r.payload.ml ?? 0));
  const water7d = dates.map((d) => ({ date: d, ml: waterByDay.get(d) ?? 0 }));

  const lastPayload = (measures[0]?.payload ?? ({})) as Record<string, unknown>;
  const lastWeight = (lastPayload['weightKg'] as number | undefined);
  const requiredKeys = ['weightKg', 'waistCm', 'hipsCm', 'chestCm', 'trainingAgeYears'];
  const basicOk = requiredKeys.every((k) => typeof lastPayload[k] === 'number' && !Number.isNaN(lastPayload[k] as number));
  const goalOk = typeof lastPayload['goal'] === 'string' && (lastPayload['goal'] as string).length > 0;
  const bioOk = typeof lastPayload['bio'] === 'string' && (lastPayload['bio'] as string).trim().length >= 10;
  const hasBaseline = Boolean(basicOk && goalOk && bioOk);
  const activeGoals = goals.filter((g) => g.payload['status'] === 'active').length;

  return { sleepAvgMin7d, sleepAvgRating7d, kcal7d, water7d, lastWeight, activeGoals, hasBaseline };
}


