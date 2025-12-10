import { PrismaClient } from '@prisma/client';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV !== 'production' ? ['query', 'error', 'warn'] : ['error'],
  });

// Keep a single instance in development to avoid exhausting connections
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// Attach listeners to surface Prisma errors and attempt reconnects on transient failures.
(prisma as any).$on('error', (err: any) => {
  // Log detailed error for debugging, but don't let it crash the entire process immediately
  // (some errors may be transient network issues).
  // eslint-disable-next-line no-console
  console.error('[prisma] client error', err);
});

async function connectWithRetry(maxRetries = 5, delayMs = 2000) {
  let attempt = 0;
  while (attempt < maxRetries) {
    try {
      await prisma.$connect();
      // eslint-disable-next-line no-console
      console.log('[prisma] connected');
      return;
    } catch (err) {
      attempt += 1;
      // eslint-disable-next-line no-console
      console.warn(`[prisma] connect attempt ${attempt} failed: ${(err as Error).message}`);
      if (attempt >= maxRetries) {
        // Final failure - rethrow so caller can decide (Next.js dev will show error logs).
        // eslint-disable-next-line no-console
        console.error('[prisma] failed to connect after retries');
        throw err;
      }
      // exponential backoff
      // eslint-disable-next-line no-await-in-loop
      await new Promise((res) => setTimeout(res, delayMs * attempt));
    }
  }
}

// Try to connect immediately in dev so connection problems surface early and are retried.
// We don't await here to avoid blocking module initialization; any top-level usage will
// await connection as needed. However, kick off a background connect attempt.
connectWithRetry().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('[prisma] background connect error:', (err as Error).message || err);
});

// Global process handlers to attempt graceful shutdown of Prisma when the process is exiting.
process.on('beforeExit', async () => {
  try {
    await prisma.$disconnect();
    // eslint-disable-next-line no-console
    console.log('[prisma] disconnected (beforeExit)');
  } catch (e) {
    // eslint-disable-next-line no-console
    console.warn('[prisma] error during disconnect (beforeExit)', e);
  }
});

process.on('SIGINT', async () => {
  try {
    await prisma.$disconnect();
  } finally {
    process.exit();
  }
});

process.on('uncaughtException', async (err) => {
  // Log the exception and attempt to disconnect Prisma gracefully.
  // Do NOT re-throw here to avoid crashing the dev server on transient DB problems.
  // eslint-disable-next-line no-console
  console.error('[uncaughtException]', err);
  try {
    await prisma.$disconnect();
  } catch (e) {
    // eslint-disable-next-line no-console
    console.warn('[prisma] error during disconnect after uncaughtException', e);
  }
  // NOTE: we intentionally do not re-throw in development to keep the server alive.
});

process.on('unhandledRejection', async (reason) => {
  // eslint-disable-next-line no-console
  console.error('[unhandledRejection]', reason);
  try {
    await prisma.$disconnect();
  } catch (e) {
    // eslint-disable-next-line no-console
    console.warn('[prisma] error during disconnect after unhandledRejection', e);
  }
});


