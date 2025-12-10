export type Lang = 'pl' | 'en' | 'ru';

export type MacroTargets = {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
};

export type WaterTarget = { ml: number };

export type BodyMeasures = {
  weightKg?: number;
  chestCm?: number;
  waistCm?: number;
  hipsCm?: number;
  thighCm?: number;
  armCm?: number;
};

export type TrainingEntry = {
  id: string;
  startedAt: string; // ISO
  durationMin: number;
  type: 'strength' | 'cardio' | 'hiit' | 'mobility' | 'other';
  rpe?: number; // 1-10
  notes?: string;
  sets?: Array<{
    exercise: string;
    reps?: number;
    weightKg?: number;
    distanceKm?: number;
    timeSec?: number;
  }>;
  pr?: Array<{ exercise: string; best: string }>;
};

export type MealEntry = {
  id: string;
  time: string; // ISO
  name: string;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  notes?: string;
};

export type SleepStress = {
  sleepHours?: number;
  sleepQuality?: 1 | 2 | 3 | 4 | 5;
  stress?: 1 | 2 | 3 | 4 | 5;
  mood?: 1 | 2 | 3 | 4 | 5;
};

export type DayEntry = {
  date: string; // YYYY-MM-DD
  steps?: number;
  waterMl?: number;
  meals: MealEntry[];
  trainings: TrainingEntry[];
  sleepStress?: SleepStress;
  measures?: BodyMeasures; // opcjonalne dzienne pomiary
  notes?: string;
  coachNote?: string; // widoczne od trenera
};

export type Goals = {
  current: BodyMeasures;
  target: BodyMeasures & { targetDate?: string };
  macroTargets: MacroTargets;
  waterTarget: WaterTarget;
};

export type Profile = {
  id: string;
  lang: Lang;
  name: string;
  email: string;
  photoUrl?: string;
  goals: Goals;
  plan?: {
    // tygodniowy plan inspirowany trenerem
    weekdays: Array<{ day: number; focus: string; workout?: string; notes?: string }>;
  };
  history: Record<string, DayEntry>; // key=date
  createdAt: string;
  updatedAt: string;
};

export type ApiOk = { ok: true };
export type ApiDayResponse = { day: DayEntry | null };
export type ApiProfileResponse = { profile: Profile };


