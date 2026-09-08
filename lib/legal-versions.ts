/** Shared version stamp for public legal documents published on 7 September 2026. */
export const LEGAL_DOCUMENTS_VERSION = '2026-09-07';

/** Explicit consent to process user-provided health data (exercise restrictions). */
export const HEALTH_CONSENT_VERSION = '2026-09-06';

export function isLegalAccepted(value: unknown): boolean {
  return value === true || value === 'true';
}

export function isConsentChecked(value: unknown): boolean {
  return isLegalAccepted(value) || value === 'on' || value === '1' || value === 1;
}
