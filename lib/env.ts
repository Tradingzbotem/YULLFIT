import { z } from "zod";

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  NEXTAUTH_URL: z.string().url(),
  NEXTAUTH_SECRET: z.string().min(16),
  DATABASE_URL: z.string().url().or(z.string().startsWith("postgresql://")).optional(),
  POSTGRES_PRISMA_URL: z
    .string()
    .url()
    .or(z.string().startsWith("postgresql://"))
    .optional(),
  ADMIN_EMAILS: z.string().default(""),
  COACH_EMAILS: z.string().default(""),
});

const raw = {
  NODE_ENV: process.env.NODE_ENV,
  NEXTAUTH_URL: process.env.NEXTAUTH_URL,
  NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
  DATABASE_URL: process.env.DATABASE_URL,
  POSTGRES_PRISMA_URL: process.env.POSTGRES_PRISMA_URL,
  ADMIN_EMAILS: process.env.ADMIN_EMAILS,
  COACH_EMAILS: process.env.COACH_EMAILS,
};

let parsed: z.infer<typeof schema>;
const isProd = raw.NODE_ENV === "production";
const isVercel = process.env.VERCEL === "1" || process.env.VERCEL === "true";
const isBuild = process.env.npm_lifecycle_event === "build" || process.env.NEXT_PHASE === "phase-production-build";
const result = schema.safeParse(raw);
if (result.success) {
  parsed = result.data;
} else if (!isProd || (isProd && isBuild && !isVercel)) {
  const fallback = {
    NODE_ENV: (raw.NODE_ENV as "development" | "test" | "production") ?? "development",
    NEXTAUTH_URL: raw.NEXTAUTH_URL ?? "http://localhost:3000",
    NEXTAUTH_SECRET: raw.NEXTAUTH_SECRET ?? "dev-secret-1234567890123456",
    DATABASE_URL: raw.DATABASE_URL ?? undefined,
    // Do NOT provide a default Postgres URL in development fallbacks.
    // Leaving this undefined prevents accidental connection attempts and noisy Prisma/pg errors.
    POSTGRES_PRISMA_URL: raw.POSTGRES_PRISMA_URL ?? undefined,
    ADMIN_EMAILS: raw.ADMIN_EMAILS ?? "",
    COACH_EMAILS: raw.COACH_EMAILS ?? "",
  };
  const second = schema.safeParse(fallback);
  if (second.success) {
    parsed = second.data;
    // eslint-disable-next-line no-console
    console.warn(`[env] Using development fallbacks for: ${result.error.issues.map(i => i.path.join(".")).join(", ")}`);
  } else {
    throw result.error;
  }
} else {
  throw result.error;
}

export const env = parsed;

export const DB_URL: string | undefined = process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL || process.env.DATABASE_URL;

if (!DB_URL) {
  // eslint-disable-next-line no-console
  console.error('[ENV] Brak URL do bazy. Ustaw POSTGRES_URL (lokalnie) albo POSTGRES_PRISMA_URL/DATABASE_URL (prod).');
}


