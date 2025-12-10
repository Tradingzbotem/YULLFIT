import { z } from "zod";

// Common date string in YYYY-MM-DD format (lenient: trust upstream to supply valid dates)
const DateStringSchema = z.string().min(8);

export const SleepEntrySchema = z.object({
  date: DateStringSchema,
  durationMin: z.number(),
  rating: z.number(),
});

export const NoteEntrySchema = z.object({
  date: DateStringSchema,
  text: z.string(),
});

export const TrainingBlockSchema = z.object({
  name: z.string(),
  sets: z.number(),
  reps: z.string(),
  notes: z.string().optional(),
  done: z.boolean().optional(),
});

export const TrainingPlanSchema = z.object({
  id: z.string(),
  date: DateStringSchema,
  title: z.string(),
  blocks: z.array(TrainingBlockSchema),
});

export const FoodItemSchema = z.object({
  name: z.string(),
  kcal: z.number(),
  protein: z.number().optional(),
  carbs: z.number().optional(),
  fat: z.number().optional(),
  sugars: z.number().optional(),
});

export const FoodEntrySchema = z.object({
  date: DateStringSchema,
  items: z.array(FoodItemSchema),
});

export const WaterEntrySchema = z.object({
  date: DateStringSchema,
  ml: z.number(),
});

export const MeasureEntrySchema = z.object({
  date: DateStringSchema,
  weightKg: z.number().optional(),
  waistCm: z.number().optional(),
  hipsCm: z.number().optional(),
  chestCm: z.number().optional(),
  // Strength PRs
  squatKg: z.number().optional(),
  benchKg: z.number().optional(),
  deadliftKg: z.number().optional(),
  // Running metrics
  run5kMin: z.number().optional(),
  run10kMin: z.number().optional(),
  runCooperM: z.number().optional(),
});

export const GoalPlanSchema = z.object({
  id: z.string(),
  title: z.string(),
  from: DateStringSchema,
  to: DateStringSchema,
  notes: z.string().optional(),
  status: z.enum(["active", "done"]),
});

export const MessageSchema = z.object({
  id: z.string(),
  date: DateStringSchema,
  from: z.enum(["user", "coach"]),
  text: z.string(),
});

export type SleepEntry = z.infer<typeof SleepEntrySchema>;
export type NoteEntry = z.infer<typeof NoteEntrySchema>;
export type TrainingBlock = z.infer<typeof TrainingBlockSchema>;
export type TrainingPlan = z.infer<typeof TrainingPlanSchema>;
export type FoodItem = z.infer<typeof FoodItemSchema>;
export type FoodEntry = z.infer<typeof FoodEntrySchema>;
export type WaterEntry = z.infer<typeof WaterEntrySchema>;
export type MeasureEntry = z.infer<typeof MeasureEntrySchema>;
export type GoalPlan = z.infer<typeof GoalPlanSchema>;
export type Message = z.infer<typeof MessageSchema>;

export type KontoTableName =
  | "sleep"
  | "notes"
  | "trainings"
  | "foods"
  | "water"
  | "measures"
  | "goals"
  | "chat";


