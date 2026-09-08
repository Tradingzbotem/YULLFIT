import { prisma } from '@/lib/prisma';
import { HEALTH_CONSENT_VERSION } from '@/lib/legal-versions';

export type HealthConsentRecord = {
  healthConsentGrantedAt: Date | null;
  healthConsentVersion: string | null;
  healthConsentWithdrawnAt: Date | null;
};

export type HealthConsentStatus = {
  granted: boolean;
  grantedAt: string | null;
  version: string | null;
};

let ensurePromise: Promise<void> | null = null;

export async function ensureHealthConsentColumns(): Promise<void> {
  if (!ensurePromise) {
    ensurePromise = (async () => {
      await prisma.$executeRawUnsafe(
        'ALTER TABLE users ADD COLUMN IF NOT EXISTS health_consent_granted_at TIMESTAMPTZ',
      );
      await prisma.$executeRawUnsafe(
        'ALTER TABLE users ADD COLUMN IF NOT EXISTS health_consent_version TEXT',
      );
      await prisma.$executeRawUnsafe(
        'ALTER TABLE users ADD COLUMN IF NOT EXISTS health_consent_withdrawn_at TIMESTAMPTZ',
      );
    })().catch((err) => {
      ensurePromise = null;
      throw err;
    });
  }
  await ensurePromise;
}

export function isHealthConsentValid(record: HealthConsentRecord | null | undefined): boolean {
  if (!record?.healthConsentGrantedAt) return false;
  if (record.healthConsentVersion !== HEALTH_CONSENT_VERSION) return false;
  if (
    record.healthConsentWithdrawnAt &&
    record.healthConsentWithdrawnAt.getTime() >= record.healthConsentGrantedAt.getTime()
  ) {
    return false;
  }
  return true;
}

export function hasHealthDataText(value: string): boolean {
  return value.trim().length > 0;
}

export function isNewHealthDataWrite(incoming: string, previous: string): boolean {
  const next = incoming.trim();
  if (!next) return false;
  return next !== previous.trim();
}

function toStatus(record: HealthConsentRecord | null): HealthConsentStatus {
  const granted = isHealthConsentValid(record);
  return {
    granted,
    grantedAt: granted && record?.healthConsentGrantedAt ? record.healthConsentGrantedAt.toISOString() : null,
    version: granted ? record?.healthConsentVersion ?? null : null,
  };
}

async function findUserConsent(email: string) {
  return prisma.user.findFirst({
    where: { email: { equals: email, mode: 'insensitive' } },
    select: {
      id: true,
      healthConsentGrantedAt: true,
      healthConsentVersion: true,
      healthConsentWithdrawnAt: true,
    },
  });
}

export async function getHealthConsentRecord(email: string): Promise<HealthConsentRecord | null> {
  if (!email || email === 'demo') return null;
  try {
    await ensureHealthConsentColumns();
    return await findUserConsent(email);
  } catch (err) {
    console.error('[health-consent] get failed', err);
    return null;
  }
}

export async function getHealthConsentStatus(email: string): Promise<HealthConsentStatus> {
  return toStatus(await getHealthConsentRecord(email));
}

export async function grantHealthConsent(email: string): Promise<HealthConsentStatus | null> {
  if (!email || email === 'demo') return null;
  try {
    await ensureHealthConsentColumns();
    const user = await findUserConsent(email);
    if (!user) return null;
    const grantedAt = new Date();
    const updated = await prisma.user.update({
      where: { id: user.id },
      data: {
        healthConsentGrantedAt: grantedAt,
        healthConsentVersion: HEALTH_CONSENT_VERSION,
        healthConsentWithdrawnAt: null,
      },
      select: {
        healthConsentGrantedAt: true,
        healthConsentVersion: true,
        healthConsentWithdrawnAt: true,
      },
    });
    return toStatus(updated);
  } catch (err) {
    console.error('[health-consent] grant failed', err);
    return null;
  }
}

// Withdrawal stops new health writes. Existing restrictions stay in notes
// until a dedicated deletion / erasure flow is added.
export async function withdrawHealthConsent(email: string): Promise<HealthConsentStatus | null> {
  if (!email || email === 'demo') return null;
  try {
    await ensureHealthConsentColumns();
    const user = await findUserConsent(email);
    if (!user) return null;
    const updated = await prisma.user.update({
      where: { id: user.id },
      data: {
        healthConsentWithdrawnAt: new Date(),
      },
      select: {
        healthConsentGrantedAt: true,
        healthConsentVersion: true,
        healthConsentWithdrawnAt: true,
      },
    });
    return toStatus(updated);
  } catch (err) {
    console.error('[health-consent] withdraw failed', err);
    return null;
  }
}
