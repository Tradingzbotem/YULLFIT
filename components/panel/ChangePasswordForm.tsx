'use client';

import { useActionState, useEffect, useMemo, useState } from 'react';
import { useFormStatus } from 'react-dom';
import type { LandingCopy } from '@/lib/landing-copy';
import { changePasswordAction, type ChangePasswordState } from '@/app/(site)/konto/actions';

const initialState: ChangePasswordState = { ok: false };

function SubmitButton({ label, savingLabel, disabled }: { label: string; savingLabel: string; disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending || disabled}
      className="landing-btn-primary self-start rounded-full px-7 py-3.5 text-sm font-semibold text-white disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? savingLabel : label}
    </button>
  );
}

function PasswordField({
  id,
  label,
  name,
  autoComplete,
  value,
  onChange,
  show,
  onToggle,
  showLabel,
  hideLabel,
  placeholder,
}: {
  id: string;
  label: string;
  name: string;
  autoComplete: string;
  value: string;
  onChange: (value: string) => void;
  show: boolean;
  onToggle: () => void;
  showLabel: string;
  hideLabel: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          id={id}
          name={name}
          type={show ? 'text' : 'password'}
          autoComplete={autoComplete}
          required
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="landing-form-input w-full rounded-[16px] px-4 py-3.5 pr-16 text-[0.9375rem]"
        />
        <button
          type="button"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#5a6458] hover:text-[#2f312f]"
          onClick={onToggle}
          aria-label={show ? hideLabel : showLabel}
        >
          {show ? hideLabel : showLabel}
        </button>
      </div>
    </div>
  );
}

function errorMessage(state: ChangePasswordState, copy: LandingCopy['panel']['settings']): string | null {
  if (!state.error) return null;
  if (state.error === 'wrong') return copy.errorWrong;
  if (state.error === 'weak') return copy.errorWeak;
  if (state.error === 'mismatch') return copy.mismatch;
  if (state.error === 'same') return copy.errorSame;
  if (state.error === 'missing') return copy.errorMissing;
  if (state.error === 'demo') return copy.errorDemo;
  return copy.errorGeneric;
}

export default function ChangePasswordForm({ copy }: { copy: LandingCopy['panel'] }) {
  const [state, formAction] = useActionState(changePasswordAction, initialState);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const s = copy.settings;

  useEffect(() => {
    if (!state.at) return;
    if (state.ok) {
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: s.saved } }));
    }
  }, [state.ok, state.at, s.saved]);

  const clientMismatch = Boolean(confirmPassword && newPassword !== confirmPassword);
  const canSubmit = useMemo(() => {
    if (!currentPassword || !newPassword || !confirmPassword) return false;
    if (newPassword.length < 8) return false;
    if (newPassword !== confirmPassword) return false;
    if (newPassword === currentPassword) return false;
    return true;
  }, [currentPassword, newPassword, confirmPassword]);

  const serverError = errorMessage(state, s);
  const visibleError = clientMismatch ? s.mismatch : !state.ok ? serverError : null;

  return (
    <form action={formAction} className="flex max-w-md flex-col gap-4">
      <PasswordField
        id="settings-current-password"
        label={s.currentPassword}
        name="currentPassword"
        autoComplete="current-password"
        value={currentPassword}
        onChange={setCurrentPassword}
        show={showCurrent}
        onToggle={() => setShowCurrent((open) => !open)}
        showLabel={s.showPassword}
        hideLabel={s.hidePassword}
      />
      <PasswordField
        id="settings-new-password"
        label={s.newPassword}
        name="newPassword"
        autoComplete="new-password"
        value={newPassword}
        onChange={setNewPassword}
        show={showNew}
        onToggle={() => setShowNew((open) => !open)}
        showLabel={s.showPassword}
        hideLabel={s.hidePassword}
        placeholder={s.passwordHint}
      />
      <PasswordField
        id="settings-confirm-password"
        label={s.confirmPassword}
        name="confirmPassword"
        autoComplete="new-password"
        value={confirmPassword}
        onChange={setConfirmPassword}
        show={showConfirm}
        onToggle={() => setShowConfirm((open) => !open)}
        showLabel={s.showPassword}
        hideLabel={s.hidePassword}
      />
      {visibleError ? (
        <p className="rounded-[16px] border border-[#8b3a3a]/30 bg-[#8b3a3a]/10 px-4 py-3 text-[0.875rem] text-[#8b3a3a]" role="alert">
          {visibleError}
        </p>
      ) : null}
      <SubmitButton label={s.submit} savingLabel={s.saving} disabled={!canSubmit} />
    </form>
  );
}
