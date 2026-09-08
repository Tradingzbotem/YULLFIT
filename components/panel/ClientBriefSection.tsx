'use client';

import { useActionState, useEffect, useState, useTransition } from 'react';
import { useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import { withLandingLang } from '@/lib/landing-locale';
import type { ClientBrief } from '@/lib/schemas/konto';
import {
  saveClientBriefAction,
  withdrawHealthConsentAction,
  type BriefSaveState,
} from '@/app/(site)/konto/actions';

const initialSaveState: BriefSaveState = { ok: false };

function SaveButton({ label, savingLabel }: { label: string; savingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="landing-btn-primary self-start rounded-full px-7 py-3.5 text-sm font-semibold text-white disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? savingLabel : label}
    </button>
  );
}

function briefErrorMessage(state: BriefSaveState, copy: LandingCopy['panel']) {
  if (!state.error) return null;
  if (state.error === 'health_consent_required') {
    return state.goalsSaved ? copy.healthConsentGoalsSaved : copy.healthConsentRequired;
  }
  return copy.briefSaveError;
}

export default function ClientBriefSection({
  copy,
  brief,
  lang,
  healthConsentGranted,
}: {
  copy: LandingCopy['panel'];
  brief: ClientBrief;
  lang: LandingLang;
  healthConsentGranted: boolean;
}) {
  const [state, formAction] = useActionState(saveClientBriefAction, initialSaveState);
  const router = useRouter();
  const filled = Boolean(brief.goals.trim() || brief.restrictions.trim());
  const [open, setOpen] = useState(!filled);
  const [consented, setConsented] = useState(false);
  const [clientError, setClientError] = useState<string | null>(null);
  const [withdrawError, setWithdrawError] = useState<string | null>(null);
  const [withdrawnNote, setWithdrawnNote] = useState(false);
  const [withdrawing, startWithdraw] = useTransition();

  useEffect(() => {
    if (!state.at) return;
    if (state.ok) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: copy.savedBrief } }));
      setClientError(null);
    }
    router.refresh();
  }, [state.ok, state.at, copy.savedBrief, router]);

  const serverError = briefErrorMessage(state, copy);

  return (
    <details
      id="cele"
      className="group rounded-[16px] border border-[rgba(55,58,54,0.12)] bg-[rgba(235,235,232,0.55)]"
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-[16px] px-4 py-3.5 text-left [&::-webkit-details-marker]:hidden">
        <span>
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-[0.875rem] font-semibold text-[#2f312f]">{copy.tiles.brief.title}</span>
            <span className="rounded-full border border-[rgba(55,58,54,0.14)] bg-white/50 px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-[#5a6458]">
              {filled ? copy.briefFilled : copy.briefOptional}
            </span>
          </span>
          <span className="mt-1 block text-[0.75rem] leading-relaxed text-[#5a6458]">{copy.briefHint}</span>
        </span>
        <ChevronDown
          className="h-4 w-4 shrink-0 text-[#5a6458] transition-transform duration-200 group-open:rotate-180"
          strokeWidth={1.8}
          aria-hidden
        />
      </summary>
      <form
        action={formAction}
        className="flex flex-col gap-5 border-t border-[rgba(55,58,54,0.1)] px-4 pb-4 pt-4"
        onSubmit={(event) => {
          const form = event.currentTarget;
          const restrictions = String(new FormData(form).get('restrictions') ?? '').trim();
          const writingHealth = restrictions.length > 0 && restrictions !== brief.restrictions.trim();
          if (writingHealth && !healthConsentGranted && !consented) {
            event.preventDefault();
            setClientError(copy.healthConsentRequired);
          } else {
            setClientError(null);
          }
        }}
      >
        <div>
          <label htmlFor="goals" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
            {copy.goalsLabel}
          </label>
          <textarea
            id="goals"
            name="goals"
            rows={4}
            defaultValue={brief.goals}
            placeholder={copy.goalsPlaceholder}
            className="landing-form-input mt-2 w-full resize-y rounded-[16px] px-4 py-3.5 text-[0.9375rem]"
          />
        </div>
        <div>
          <label htmlFor="restrictions" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
            {copy.restrictionsLabel}
          </label>
          <textarea
            id="restrictions"
            name="restrictions"
            rows={4}
            defaultValue={brief.restrictions}
            placeholder={copy.restrictionsPlaceholder}
            className="landing-form-input mt-2 w-full resize-y rounded-[16px] px-4 py-3.5 text-[0.9375rem]"
          />
        </div>
        {healthConsentGranted ? (
          <div className="rounded-[16px] border border-[rgba(55,58,54,0.1)] bg-[rgba(253,246,243,0.72)] px-4 py-3.5">
            <p className="text-[0.875rem] leading-relaxed text-[#2f312f]">{copy.healthConsentActive}</p>
            <p className="mt-1 text-[0.8125rem] leading-relaxed text-[#5a6458]">
              {copy.healthConsentNote}{' '}
              <Link
                href={withLandingLang('/polityka-prywatnosci', lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="landing-legal-check__link"
              >
                {copy.healthConsentPrivacyLink}
              </Link>
            </p>
            <button
              type="button"
              disabled={withdrawing}
              className="mt-3 text-[0.8125rem] font-semibold text-[#5a6458] underline decoration-[rgba(90,100,88,0.35)] underline-offset-4 hover:text-[#2f312f] disabled:opacity-60"
              onClick={() => {
                if (!window.confirm(copy.healthConsentWithdrawConfirm)) return;
                startWithdraw(async () => {
                  const result = await withdrawHealthConsentAction();
                  if (!result.ok) {
                    setWithdrawError(copy.healthConsentWithdrawError);
                    return;
                  }
                  setWithdrawError(null);
                  setWithdrawnNote(true);
                  setConsented(false);
                  router.refresh();
                });
              }}
            >
              {withdrawing ? copy.saving : copy.healthConsentWithdraw}
            </button>
          </div>
        ) : (
          <fieldset className="landing-legal-checks mt-0">
            <legend className="sr-only">{copy.healthConsentLabel}</legend>
            <label className="landing-legal-check" htmlFor="health-consent">
              <input
                id="health-consent"
                name="healthConsent"
                type="checkbox"
                value="true"
                checked={consented}
                onChange={(event) => {
                  setConsented(event.target.checked);
                  setClientError(null);
                }}
              />
              <span>{copy.healthConsentLabel}</span>
            </label>
            <p className="px-1 text-[0.8125rem] leading-relaxed text-[#5a6458]">
              {copy.healthConsentNote}{' '}
              <Link
                href={withLandingLang('/polityka-prywatnosci', lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="landing-legal-check__link"
              >
                {copy.healthConsentPrivacyLink}
              </Link>
            </p>
          </fieldset>
        )}
        {clientError || serverError || withdrawError ? (
          <p className="rounded-[16px] border border-[#8b3a3a]/30 bg-[#8b3a3a]/10 px-4 py-3 text-[0.875rem] text-[#8b3a3a]" role="alert">
            {clientError || serverError || withdrawError}
          </p>
        ) : null}
        {withdrawnNote && !healthConsentGranted ? (
          <p className="rounded-[16px] border border-[rgba(63,66,62,0.2)] bg-[rgba(235,235,232,0.92)] px-4 py-3 text-[0.875rem] text-[#2f312f]" role="status">
            {copy.healthConsentWithdrawn}
          </p>
        ) : null}
        {state.ok && state.at ? (
          <p className="rounded-[16px] border border-[rgba(63,66,62,0.2)] bg-[rgba(235,235,232,0.92)] px-4 py-3 text-[0.875rem] text-[#2f312f]" role="status">
            {copy.savedBrief}
          </p>
        ) : null}
        <SaveButton label={copy.save} savingLabel={copy.saving} />
      </form>
    </details>
  );
}
