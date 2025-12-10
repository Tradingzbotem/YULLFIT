import { z } from 'zod';
import type { DayEntry, TrainingEntry } from './types';

// Helpers
const fiveScale = z.preprocess(
  (v) => {
    const n = Number(v);
    if (Number.isFinite(n)) {
      const clamped = Math.min(5, Math.max(1, Math.round(n)));
      return clamped;
    }
    return v;
  },
  z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
);
const posInt = z.coerce.number().int().min(0);
const posNum = z.coerce.number().min(0);

export const bodyMeasuresSchema = z
  .object({
    weightKg: posNum.optional(),
    chestCm: posNum.optional(),
    waistCm: posNum.optional(),
    hipsCm: posNum.optional(),
    thighCm: posNum.optional(),
    armCm: posNum.optional(),
  })
  .strict();

export const mealEntrySchema = z
  .object({
    id: z.string().min(1),
    time: z.string().min(1), // ISO
    name: z.string().min(1),
    kcal: posNum,
    protein: posNum,
    carbs: posNum,
    fat: posNum,
    fiber: posNum.optional(),
    notes: z.string().max(1000).optional(),
  })
  .strict();

export const trainingSetSchema = z
  .object({
    exercise: z.string().min(1),
    reps: posInt.optional(),
    weightKg: posNum.optional(),
    distanceKm: posNum.optional(),
    timeSec: posInt.optional(),
  })
  .strict();

export const trainingPrSchema = z
  .object({
    exercise: z.string().min(1),
    best: z.string().min(1),
  })
  .strict();

export const trainingEntrySchema = z
  .object({
    id: z.string().min(1),
    startedAt: z.string().min(1), // ISO
    durationMin: posInt,
    type: z.enum(['strength', 'cardio', 'hiit', 'mobility', 'other']),
    rpe: z.coerce.number().int().min(1).max(10).optional(),
    notes: z.string().max(2000).optional(),
    sets: z.array(trainingSetSchema).optional(),
    pr: z.array(trainingPrSchema).optional(),
  })
  .strict();

export const sleepStressSchema = z
  .object({
    sleepHours: posNum.max(24).optional(),
    sleepQuality: fiveScale.optional(),
    stress: fiveScale.optional(),
    mood: fiveScale.optional(),
  })
  .strict();

export const dayEntrySchema = z
  .object({
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), // YYYY-MM-DD
    steps: posInt.optional(),
    waterMl: posInt.optional(),
    meals: z.array(mealEntrySchema).default([]),
    trainings: z.array(trainingEntrySchema).default([]),
    sleepStress: sleepStressSchema.optional(),
    measures: bodyMeasuresSchema.optional(),
    notes: z.string().max(5000).optional(),
    coachNote: z.string().max(5000).optional(),
  })
  .strict();

export type DayEntryInput = z.infer<typeof dayEntrySchema>;

// Additional domain schemas used elsewhere
export const macroTargetsSchema = z
  .object({
    kcal: posNum,
    protein: posNum,
    carbs: posNum,
    fat: posNum,
    fiber: posNum.optional(),
  })
  .strict();

export const waterTargetSchema = z
  .object({
    ml: posInt,
  })
  .strict();

export const goalsSchema = z
  .object({
    current: bodyMeasuresSchema,
    target: bodyMeasuresSchema.extend({ targetDate: z.string().min(1).optional() }),
    macroTargets: macroTargetsSchema,
    waterTarget: waterTargetSchema,
  })
  .strict();

export const profileSchema = z
  .object({
    id: z.string().min(1),
    lang: z.enum(['pl', 'en', 'ru']),
    name: z.string().min(1),
    email: z.string().email(),
    photoUrl: z.string().url().optional(),
    goals: goalsSchema,
    plan: z
      .object({
        weekdays: z.array(
          z.object({
            day: z.coerce.number().int().min(0).max(6),
            focus: z.string(),
            workout: z.string().optional(),
            notes: z.string().optional(),
          }).strict(),
        ),
      })
      .strict()
      .optional(),
    history: z.record(dayEntrySchema),
    createdAt: z.string().min(1),
    updatedAt: z.string().min(1),
  })
  .strict();

export function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

// Returns local calendar date in YYYY-MM-DD regardless of timezone
// Useful for day-based logs where the user's local day matters
export function toLocalIsoDate(date: Date): string {
  const offsetMin = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offsetMin * 60_000);
  return local.toISOString().slice(0, 10);
}

export function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function movingAverage(values: Array<number | undefined>, window: number): number[] {
  const result: number[] = [];
  const buffer: number[] = [];
  for (let i = 0; i < values.length; i++) {
    const v = values[i];
    if (typeof v === 'number') buffer.push(v);
    if (buffer.length > window) buffer.shift();
    if (buffer.length === 0) {
      result.push(NaN);
    } else {
      const avg = buffer.reduce((a, b) => a + b, 0) / buffer.length;
      result.push(Number(avg.toFixed(2)));
    }
  }
  return result;
}

export function sum<T>(arr: T[], map: (v: T) => number): number {
  return arr.reduce((acc, v) => acc + map(v), 0);
}

export function calcDayCalories(day: DayEntry): number {
  return sum(day.meals, (m) => m.kcal);
}

export function calcDayMacros(day: DayEntry) {
  const protein = sum(day.meals, (m) => m.protein);
  const carbs = sum(day.meals, (m) => m.carbs);
  const fat = sum(day.meals, (m) => m.fat);
  const fiber = sum(day.meals, (m) => m.fiber ?? 0);
  return { protein, carbs, fat, fiber, kcal: calcDayCalories(day) };
}

export function calcTrainingLoadMinutes(day: DayEntry): number {
  return sum(day.trainings, (t) => t.durationMin);
}

export function calcStrengthTonnage(day: DayEntry): number {
  return sum(
    day.trainings,
    (t) => (t.type === 'strength' ? sum(t.sets ?? [], (s) => (s.weightKg ?? 0) * (s.reps ?? 0)) : 0),
  );
}

export function detectPrs(prev: TrainingEntry | undefined, current: TrainingEntry): TrainingEntry['pr'] | undefined {
  if (!current.sets || current.type !== 'strength') return current.pr;
  const prs: Array<{ exercise: string; best: string }> = [];
  const mapBest = new Map<string, number>();
  for (const s of current.sets) {
    const score = (s.reps ?? 0) * (s.weightKg ?? 0);
    if (!mapBest.has(s.exercise) || score > (mapBest.get(s.exercise) ?? 0)) {
      mapBest.set(s.exercise, score);
    }
  }
  for (const [exercise, score] of mapBest.entries()) {
    const prevBest = 0;
    if (score > prevBest && score > 0) prs.push({ exercise, best: `${score}` });
  }
  return prs.length ? prs : current.pr;
}

export function ensureDayShape(date: string, partial?: Partial<DayEntry>): DayEntry {
  const p = partial ?? {};
  const base: DayEntry = {
    date,
    steps: p.steps,
    waterMl: p.waterMl,
    meals: p.meals ?? [],
    trainings: p.trainings ?? [],
    sleepStress: p.sleepStress
      ? {
        sleepHours: p.sleepStress.sleepHours,
        sleepQuality: p.sleepStress.sleepQuality,
        stress: p.sleepStress.stress,
        mood: p.sleepStress.mood,
      }
      : undefined,
    measures: p.measures,
    notes: p.notes,
    coachNote: p.coachNote,
  };
  return base;
}

export function uid(prefix = 'id'): string {
  return `${prefix}_${Math.random().toString(36).slice(2)}_${Date.now().toString(36)}`;
}

// Auth helpers
export function getSessionEmailFromCookie(input?: string | null): string | null {
  if (!input) return null;
  try {
    // Try treat input as raw cookie value (e.g. "%7B%22email%22%3A%22x%40y%22%7D")
    const maybeDecoded = decodeURIComponent(input);
    const direct = JSON.parse(maybeDecoded);
    if (typeof (direct as { email?: unknown })?.email === 'string') {
      return (direct as { email?: string }).email ?? null;
    }
  } catch { /* fallthrough to header parsing */ }
  try {
    // Fallback: treat input as cookie header string
    const parts = input.split(/;\s*/);
    const session = parts.find((p) => p.startsWith('session='));
    if (!session) return null;
    const val = decodeURIComponent(session.split('=')[1] ?? '');
    const parsed = JSON.parse(val);
    return typeof parsed?.email === 'string' ? parsed.email : null;
  } catch {
    return null;
  }
}

// Admin helpers
export function getAdminEmails(): string[] {
  const admins = (process.env.ADMIN_EMAILS ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const coaches = (process.env.COACH_EMAILS ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  return Array.from(new Set([...admins, ...coaches]));
}

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const allowed = getAdminEmails();
  return allowed.includes(email);
}


