import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { DayEntry, Goals, MealEntry, Profile, TrainingEntry } from './types';
import { addDays, calcDayMacros, ensureDayShape, toIsoDate, toLocalIsoDate, uid } from './utils';

type StoreState = {
  profile: Profile | null;
  selectedDate: string; // YYYY-MM-DD
  setSelectedDate: (date: string) => void;
  setProfile: (p: Profile) => void;
  sessionEmail: string;
  setSessionEmail: (email: string) => void;
  upsertDay: (day: DayEntry) => void;
  addMeal: (date: string, meal: Omit<MealEntry, 'id'> & { id?: string }) => MealEntry;
  addWater: (date: string, ml: number) => number;
  addTraining: (date: string, tr: Omit<TrainingEntry, 'id'> & { id?: string }) => TrainingEntry;
  setSleepStress: (date: string, v: NonNullable<DayEntry['sleepStress']>) => void;
  setMeasures: (date: string, v: NonNullable<DayEntry['measures']>) => void;
  caloriesFor: (date: string) => number;
  macrosFor: (date: string) => ReturnType<typeof calcDayMacros>;
  waterFor: (date: string) => number;
  weekTrainingLoadMinutes: (anchor: string) => number;
  seedIfEmpty: () => void;
};

const LS_KEY = 'yullfit:profile:v1';

function synthDays(start: Date, days: number, goals: Goals): Record<string, DayEntry> {
  const history: Record<string, DayEntry> = {};
  let weight = goals.current.weightKg ?? 80;
  for (let i = days - 1; i >= 0; i--) {
    const d = addDays(start, -i);
    const date = toIsoDate(d);
    const waterMl = Math.round(goals.waterTarget.ml * (0.7 + Math.random() * 0.6));
    const kcal = Math.round(goals.macroTargets.kcal * (0.85 + Math.random() * 0.3));
    const protein = Math.round(goals.macroTargets.protein * (0.8 + Math.random() * 0.4));
    const carbs = Math.round(goals.macroTargets.carbs * (0.8 + Math.random() * 0.4));
    const fat = Math.round(goals.macroTargets.fat * (0.8 + Math.random() * 0.4));
    const meals: MealEntry[] = [
      { id: uid('meal'), time: new Date(d.setHours(9, 0, 0, 0)).toISOString(), name: 'Breakfast', kcal: Math.round(kcal * 0.25), protein: Math.round(protein * 0.25), carbs: Math.round(carbs * 0.25), fat: Math.round(fat * 0.25) },
      { id: uid('meal'), time: new Date(d.setHours(13, 0, 0, 0)).toISOString(), name: 'Lunch', kcal: Math.round(kcal * 0.35), protein: Math.round(protein * 0.35), carbs: Math.round(carbs * 0.35), fat: Math.round(fat * 0.35) },
      { id: uid('meal'), time: new Date(d.setHours(19, 0, 0, 0)).toISOString(), name: 'Dinner', kcal: Math.round(kcal * 0.3), protein: Math.round(protein * 0.3), carbs: Math.round(carbs * 0.3), fat: Math.round(fat * 0.3) },
    ];
    // Drift weight slightly
    weight += (Math.random() - 0.5) * 0.2;
    history[date] = {
      date,
      steps: Math.round(6000 + Math.random() * 6000),
      waterMl,
      meals,
      trainings: [],
      sleepStress: { sleepHours: 6 + Math.random() * 3, sleepQuality: (Math.floor(Math.random() * 5) + 1) as 1 | 2 | 3 | 4 | 5, stress: (Math.floor(Math.random() * 5) + 1) as 1 | 2 | 3 | 4 | 5, mood: (Math.floor(Math.random() * 5) + 1) as 1 | 2 | 3 | 4 | 5 },
      measures: { weightKg: Number(weight.toFixed(1)) },
      notes: '',
      coachNote: '',
    };
  }
  return history;
}

function seedProfile(): Profile {
  const now = new Date();
  const goals: Goals = {
    current: { weightKg: 80 },
    target: { weightKg: 76, waistCm: 82, targetDate: new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000).toISOString() },
    macroTargets: { kcal: 2000, protein: 140, carbs: 200, fat: 70, fiber: 25 },
    waterTarget: { ml: 2200 },
  };
  const history = synthDays(now, 14, goals);
  return {
    id: uid('profile'),
    lang: 'pl',
    name: 'YullFit User',
    email: 'user@example.com',
    goals,
    plan: {
      weekdays: [
        { day: 1, focus: 'Upper body', workout: 'Push/Pull' },
        { day: 2, focus: 'Cardio', workout: 'Intervals' },
        { day: 3, focus: 'Lower body', workout: 'Squats/Deadlifts' },
        { day: 4, focus: 'Mobility', workout: 'Yoga' },
        { day: 5, focus: 'Full body', workout: 'Circuit' },
        { day: 6, focus: 'Active rest' },
        { day: 0, focus: 'Rest' },
      ],
    },
    history,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
  };
}

export const useProfileStore = create<StoreState>()(
  persist(
    (set, get) => ({
      profile: null,
      selectedDate: toLocalIsoDate(new Date()),
      sessionEmail: '',
      setSessionEmail: (email) => set({ sessionEmail: email }),
      setSelectedDate: (date) => set({ selectedDate: date }),
      setProfile: (p) => {
        const prev = get().profile;
        // Only merge if we are in the same session; otherwise replace
        const merged = prev && get().sessionEmail
          ? { ...p, history: { ...(prev.history ?? {}), ...(p.history ?? {}) } }
          : p;
        set({ profile: merged });
      },
      upsertDay: (day) => {
        const state = get();
        if (!state.profile) return;
        const next = { ...state.profile };
        next.history[day.date] = ensureDayShape(day.date, day);
        next.updatedAt = new Date().toISOString();
        set({ profile: next });
      },
      addMeal: (date, meal) => {
        const state = get();
        if (!state.profile) throw new Error('No profile');
        const id = meal.id ?? uid('meal');
        const day = ensureDayShape(date, state.profile.history[date]);
        day.meals = [...day.meals, { ...meal, id } as MealEntry];
        get().upsertDay(day);
        return { ...(meal as MealEntry), id };
      },
      addWater: (date, ml) => {
        const state = get();
        if (!state.profile) throw new Error('No profile');
        const day = ensureDayShape(date, state.profile.history[date]);
        day.waterMl = (day.waterMl ?? 0) + ml;
        get().upsertDay(day);
        return day.waterMl ?? 0;
      },
      addTraining: (date, tr) => {
        const id = tr.id ?? uid('tr');
        const state = get();
        if (!state.profile) throw new Error('No profile');
        const day = ensureDayShape(date, state.profile.history[date]);
        day.trainings = [...day.trainings, { ...(tr as TrainingEntry), id }];
        get().upsertDay(day);
        return { ...(tr as TrainingEntry), id };
      },
      setSleepStress: (date, v) => {
        const state = get();
        if (!state.profile) throw new Error('No profile');
        const day = ensureDayShape(date, state.profile.history[date]);
        day.sleepStress = { ...day.sleepStress, ...v };
        get().upsertDay(day);
      },
      setMeasures: (date, v) => {
        const state = get();
        if (!state.profile) throw new Error('No profile');
        const day = ensureDayShape(date, state.profile.history[date]);
        day.measures = { ...day.measures, ...v };
        get().upsertDay(day);
      },
      caloriesFor: (date) => {
        const state = get();
        const d = state.profile?.history[date];
        if (!d) return 0;
        return d.meals.reduce((acc, m) => acc + m.kcal, 0);
      },
      macrosFor: (date) => {
        const state = get();
        const d = state.profile?.history[date];
        return d ? calcDayMacros(d) : { protein: 0, carbs: 0, fat: 0, fiber: 0, kcal: 0 };
      },
      waterFor: (date) => get().profile?.history[date]?.waterMl ?? 0,
      weekTrainingLoadMinutes: (anchor) => {
        const state = get();
        const profile = state.profile;
        if (!profile) return 0;
        const dt = new Date(anchor);
        const start = addDays(dt, -dt.getDay());
        let sum = 0;
        for (let i = 0; i < 7; i++) {
          const date = toIsoDate(addDays(start, i));
          const d = profile.history[date];
          if (d) sum += d.trainings.reduce((acc, t) => acc + t.durationMin, 0);
        }
        return sum;
      },
      seedIfEmpty: () => {
        const state = get();
        if (state.profile) return;
        const seeded = seedProfile();
        set({ profile: seeded });
      },
    }),
    {
      name: LS_KEY,
      // Persist only neutral fields to avoid leaking profile data across users
      partialize: (state) => ({ selectedDate: state.selectedDate, sessionEmail: state.sessionEmail }),
    },
  ),
);


