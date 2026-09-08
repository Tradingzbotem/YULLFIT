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

export const CalendarEventSchema = z.object({
  kind: z.literal("calendar_event"),
  date: DateStringSchema,
  title: z.string().min(1).max(120),
  time: z.string().regex(/^\d{2}:\d{2}$/).optional(),
  notes: z.string().max(2000).optional(),
  source: z.enum(["admin", "client"]),
  ptSlotId: z.string().optional(),
  personName: z.string().min(1).max(120).optional(),
  trainingType: z.string().max(120).optional(),
  paid: z.boolean().optional(),
  sessionsDone: z.number().int().min(0).max(999).optional(),
  packageTotal: z.number().int().min(1).max(999).optional(),
});

export const PersonalTrainingSlotSchema = z.object({
  kind: z.literal("pt_slot"),
  date: DateStringSchema,
  time: z.string().regex(/^\d{2}:\d{2}$/),
  status: z.enum(["available", "booked"]),
  bookedBy: z.string().optional(),
  bookedByName: z.string().optional(),
  bookingEventId: z.string().optional(),
});

export const PtBookingPermissionSchema = z.object({
  kind: z.literal("pt_booking_permission"),
  enabled: z.boolean(),
  date: DateStringSchema,
});

export const ChatPermissionSchema = z.object({
  kind: z.literal("chat_permission"),
  enabled: z.boolean(),
  date: DateStringSchema,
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

export const FoodUnitSchema = z.enum(['g', 'szt', 'ml']);

export const MealSlotIdSchema = z.enum(['breakfast', 'snack', 'lunch', 'meal2', 'meal3', 'dinner']);

export const FoodProductSnapshotSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    nameEn: z.string().optional(),
    nameRu: z.string().optional(),
    calories: z.number(),
    protein: z.number(),
    carbs: z.number(),
    fat: z.number(),
    sugar: z.number(),
    fiber: z.number().optional(),
    defaultUnit: FoodUnitSchema.optional(),
    gramsPerPiece: z.number().optional(),
    density: z.number().optional(),
    source: z.enum(['local', 'off']),
    brand: z.string().optional(),
    servingGrams: z.number().optional(),
  })
  .passthrough();

export const LoggedFoodItemSchema = z.object({
  key: z.string(),
  product: FoodProductSnapshotSchema,
  amount: z.number(),
  unit: FoodUnitSchema,
});

export const DiaryMealsSchema = z.object({
  breakfast: z.array(LoggedFoodItemSchema),
  snack: z.array(LoggedFoodItemSchema),
  lunch: z.array(LoggedFoodItemSchema),
  meal2: z.array(LoggedFoodItemSchema),
  meal3: z.array(LoggedFoodItemSchema),
  dinner: z.array(LoggedFoodItemSchema),
});

export const FoodMacrosSchema = z.object({
  grams: z.number(),
  calories: z.number(),
  protein: z.number(),
  carbs: z.number(),
  fat: z.number(),
  sugar: z.number(),
  fiber: z.number(),
});

export const NutritionDiarySchema = z.object({
  kind: z.literal('nutrition_diary'),
  date: DateStringSchema,
  meals: DiaryMealsSchema,
  totals: FoodMacrosSchema,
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

const OptionalCm = z.number().optional();

export const BodySideSchema = z.object({
  weightKg: OptionalCm,
  chestCm: OptionalCm,
  waistCm: OptionalCm,
  abdomenCm: OptionalCm,
  hipsCm: OptionalCm,
  glutesCm: OptionalCm,
  thighRightCm: OptionalCm,
  thighLeftCm: OptionalCm,
  calfRightCm: OptionalCm,
  calfLeftCm: OptionalCm,
  armRightCm: OptionalCm,
  armLeftCm: OptionalCm,
});

export const BodyCardPhotosSchema = z
  .object({
    front: z.string().optional(),
    right: z.string().optional(),
    back: z.string().optional(),
    left: z.string().optional(),
  })
  .optional();

export const BodyCardSchema = z.object({
  kind: z.literal('body_card'),
  date: DateStringSchema,
  name: z.string().optional(),
  measures: BodySideSchema.optional(),
  photos: BodyCardPhotosSchema,
  // Legacy before/after card — still read, never written.
  dateBefore: z.string().optional(),
  dateAfter: z.string().optional(),
  before: BodySideSchema.optional(),
  after: BodySideSchema.optional(),
});

export const ClientBriefSchema = z.object({
  kind: z.literal('brief'),
  date: DateStringSchema,
  goals: z.string(),
  restrictions: z.string(),
});

export const GoalPlanSchema = z.object({
  id: z.string(),
  title: z.string(),
  from: DateStringSchema,
  to: DateStringSchema,
  notes: z.string().optional(),
  status: z.enum(["active", "done"]),
});

export const ChatAttachmentSchema = z.object({
  url: z.string(),
  name: z.string(),
  mime: z.string(),
  kind: z.enum(["image", "document"]),
});

export const MessageSchema = z.object({
  id: z.string(),
  date: DateStringSchema,
  from: z.enum(["user", "coach"]),
  text: z.string(),
  attachment: ChatAttachmentSchema.optional(),
});

export type SleepEntry = z.infer<typeof SleepEntrySchema>;
export type NoteEntry = z.infer<typeof NoteEntrySchema>;
export type TrainingBlock = z.infer<typeof TrainingBlockSchema>;
export type TrainingPlan = z.infer<typeof TrainingPlanSchema>;
export type CalendarEvent = z.infer<typeof CalendarEventSchema>;
export type PersonalTrainingSlot = z.infer<typeof PersonalTrainingSlotSchema>;
export type PtBookingPermission = z.infer<typeof PtBookingPermissionSchema>;
export type ChatPermission = z.infer<typeof ChatPermissionSchema>;
export type FoodItem = z.infer<typeof FoodItemSchema>;
export type FoodEntry = z.infer<typeof FoodEntrySchema>;
export type NutritionDiaryEntry = z.infer<typeof NutritionDiarySchema>;
export type WaterEntry = z.infer<typeof WaterEntrySchema>;
export type MeasureEntry = z.infer<typeof MeasureEntrySchema>;
export type BodySide = z.infer<typeof BodySideSchema>;
export type BodyCard = z.infer<typeof BodyCardSchema>;
export type ClientBrief = z.infer<typeof ClientBriefSchema>;
export type GoalPlan = z.infer<typeof GoalPlanSchema>;
export type ChatAttachment = z.infer<typeof ChatAttachmentSchema>;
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


