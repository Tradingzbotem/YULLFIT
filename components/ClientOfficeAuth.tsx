'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import PhoneDialSelect from '@/components/PhoneDialSelect';
import { getLandingCopy } from '@/lib/landing-copy';
import { parseLandingLang, withLandingLang } from '@/lib/landing-locale';
import { composeE164, DEFAULT_PHONE_DIAL } from '@/lib/phone';

type Mode = 'login' | 'register';

export default function ClientOfficeAuth({ mode }: { mode: Mode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const lang = parseLandingLang(searchParams.get('lang'));
  const c = getLandingCopy(lang).office;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneDial, setPhoneDial] = useState(DEFAULT_PHONE_DIAL);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyAcknowledged, setPrivacyAcknowledged] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const fieldsValid = useMemo(() => {
    if (mode === 'login') return Boolean(email && password);
    if (!name || !surname || !email || !password || !confirmPassword) return false;
    if (!composeE164(phoneDial, phone)) return false;
    if (password.length < 8) return false;
    if (password !== confirmPassword) return false;
    return true;
  }, [mode, name, surname, email, phone, phoneDial, password, confirmPassword]);

  const formValid = fieldsValid;

  function legalMessage(): string | null {
    if (termsAccepted && privacyAcknowledged) return null;
    if (!termsAccepted && !privacyAcknowledged) return c.legalRequired;
    if (!termsAccepted) return c.termsRequired;
    return c.privacyRequired;
  }

  function messageFromRegisterError(error?: string): string {
    if (error === 'LEGAL_REQUIRED') return c.legalRequired;
    if (error === 'TERMS_REQUIRED') return c.termsRequired;
    if (error === 'PRIVACY_REQUIRED') return c.privacyRequired;
    if (error === 'PHONE_REQUIRED' || error === 'Numer telefonu jest wymagany') return c.phoneRequired;
    if (error === 'PHONE_INVALID' || error === 'Nieprawidłowy numer telefonu') return c.phoneInvalid;
    return error || c.signupError;
  }

  async function onLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) throw new Error('Login failed');
      const data = (await res.json().catch(() => ({}))) as { next?: string };
      router.push(typeof data?.next === 'string' ? data.next : '/konto');
    } catch {
      setMessage(c.loginError);
    } finally {
      setLoading(false);
    }
  }

  async function onRegister(e: React.FormEvent) {
    e.preventDefault();
    const legalError = legalMessage();
    if (legalError) {
      setMessage(legalError);
      return;
    }
    const normalizedPhone = composeE164(phoneDial, phone);
    if (!normalizedPhone) {
      setMessage(phone.trim() ? c.phoneInvalid : c.phoneRequired);
      return;
    }
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          name,
          surname,
          phone: normalizedPhone,
          termsAccepted,
          privacyAcknowledged,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { next?: string; error?: string };
      if (!res.ok) {
        throw new Error(messageFromRegisterError(data?.error));
      }
      router.push(typeof data?.next === 'string' ? data.next : '/konto');
    } catch (err) {
      setMessage((err as Error)?.message || c.signupError);
    } finally {
      setLoading(false);
    }
  }

  const loginHref = withLandingLang('/konto/logowanie', lang);
  const signupHref = withLandingLang('/konto/rejestracja', lang);

  return (
    <main className="landing-page min-h-screen w-full px-3 pb-10 pt-6 antialiased sm:px-5 sm:pb-14 md:pt-24 lg:pt-28">
      <div className="landing-glass-shell mx-auto flex w-full max-w-[1440px] justify-center">
        <div className={`landing-glass-form w-full max-w-[560px] rounded-[28px] border${mode === 'register' ? ' landing-auth-register' : ' p-5 sm:p-8'}`}>
          <div className={`landing-form-column rounded-[22px] border${mode === 'register' ? '' : ' p-6 sm:p-8'}`}>
            <p className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.14em]">
              YullFit
            </p>
            <h1 className="landing-auth-title mt-2 text-[1.55rem] font-semibold tracking-tight text-[#2f312f] sm:text-[1.7rem]">
              {c.title}
            </h1>
            <p className="landing-auth-subtitle mt-2 text-[0.9375rem] leading-relaxed text-[#4a4e4a]">{c.subtitle}</p>

            <div className="landing-auth-tabs mt-6" role="tablist" aria-label={c.title}>
              <Link
                href={loginHref}
                role="tab"
                aria-selected={mode === 'login'}
                className={`landing-auth-tab ${mode === 'login' ? 'landing-auth-tab--active' : ''}`}
              >
                {c.loginTab}
              </Link>
              <Link
                href={signupHref}
                role="tab"
                aria-selected={mode === 'register'}
                className={`landing-auth-tab ${mode === 'register' ? 'landing-auth-tab--active' : ''}`}
              >
                {c.signupTab}
              </Link>
            </div>

            {mode === 'login' ? (
              <form onSubmit={onLogin} className="mt-6 flex flex-col gap-4">
                <div>
                  <label htmlFor="office-email" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                    {c.email}
                  </label>
                  <input
                    id="office-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="landing-form-input mt-2 w-full rounded-[16px] px-4 py-3.5 text-[0.9375rem]"
                  />
                </div>
                <div>
                  <label htmlFor="office-password" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                    {c.password}
                  </label>
                  <div className="relative mt-2">
                    <input
                      id="office-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="landing-form-input w-full rounded-[16px] px-4 py-3.5 pr-16 text-[0.9375rem]"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#5a6458] hover:text-[#2f312f]"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? c.hidePassword : c.showPassword}
                    >
                      {showPassword ? c.hidePassword : c.showPassword}
                    </button>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading || !formValid}
                  className="landing-btn-primary mt-2 w-full rounded-full py-4 text-[0.96875rem] font-semibold text-white disabled:opacity-60"
                >
                  {loading ? c.loggingIn : c.loginSubmit}
                </button>
              </form>
            ) : (
              <form onSubmit={onRegister} className="landing-register-form grid grid-cols-1 sm:grid-cols-2">
                <div>
                  <label htmlFor="office-name" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                    {c.firstName}
                  </label>
                  <input
                    id="office-name"
                    type="text"
                    autoComplete="given-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="landing-form-input w-full"
                  />
                </div>
                <div>
                  <label htmlFor="office-surname" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                    {c.lastName}
                  </label>
                  <input
                    id="office-surname"
                    type="text"
                    autoComplete="family-name"
                    required
                    value={surname}
                    onChange={(e) => setSurname(e.target.value)}
                    className="landing-form-input w-full"
                  />
                </div>
                <div>
                  <label htmlFor="office-reg-email" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                    {c.email}
                  </label>
                  <input
                    id="office-reg-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="landing-form-input w-full"
                  />
                </div>
                <div className="landing-phone-field">
                  <label htmlFor="office-phone" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                    {c.phone}
                  </label>
                  <div className="landing-phone-row">
                    <PhoneDialSelect
                      id="office-phone-dial"
                      value={phoneDial}
                      lang={lang}
                      searchLabel={c.phoneSearch}
                      ariaLabel={c.phoneDial}
                      onChange={setPhoneDial}
                    />
                    <input
                      id="office-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="landing-form-input landing-phone-number w-full"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="office-reg-password" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                    {c.password}
                  </label>
                  <div className="relative">
                    <input
                      id="office-reg-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="landing-form-input w-full pr-16"
                      placeholder={c.passwordHint}
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#5a6458] hover:text-[#2f312f]"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? c.hidePassword : c.showPassword}
                    >
                      {showPassword ? c.hidePassword : c.showPassword}
                    </button>
                  </div>
                </div>
                <div>
                  <label htmlFor="office-confirm" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                    {c.passwordConfirm}
                  </label>
                  <div className="relative">
                    <input
                      id="office-confirm"
                      type={showConfirm ? 'text' : 'password'}
                      autoComplete="new-password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="landing-form-input w-full pr-16"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#5a6458] hover:text-[#2f312f]"
                      onClick={() => setShowConfirm((s) => !s)}
                      aria-label={showConfirm ? c.hidePassword : c.showPassword}
                    >
                      {showConfirm ? c.hidePassword : c.showPassword}
                    </button>
                  </div>
                  {confirmPassword && password !== confirmPassword && (
                    <p className="mt-1 text-xs text-red-700">{c.passwordMismatch}</p>
                  )}
                </div>
                <fieldset className="landing-legal-checks sm:col-span-2">
                  <legend className="sr-only">{c.legalRequired}</legend>
                  <label className="landing-legal-check" htmlFor="office-terms">
                    <input
                      id="office-terms"
                      type="checkbox"
                      checked={termsAccepted}
                      onChange={(e) => {
                        setTermsAccepted(e.target.checked);
                        setMessage(null);
                      }}
                    />
                    <span>
                      {c.termsPrefix}
                      <Link
                        href={withLandingLang('/regulamin', lang)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="landing-legal-check__link"
                      >
                        {c.termsLink}
                      </Link>
                      {c.termsSuffix}
                    </span>
                  </label>
                  <label className="landing-legal-check" htmlFor="office-privacy">
                    <input
                      id="office-privacy"
                      type="checkbox"
                      checked={privacyAcknowledged}
                      onChange={(e) => {
                        setPrivacyAcknowledged(e.target.checked);
                        setMessage(null);
                      }}
                    />
                    <span>
                      {c.privacyPrefix}
                      <Link
                        href={withLandingLang('/polityka-prywatnosci', lang)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="landing-legal-check__link"
                      >
                        {c.privacyLink}
                      </Link>
                      {c.privacySuffix}
                    </span>
                  </label>
                </fieldset>
                <button
                  type="submit"
                  disabled={loading || !formValid}
                  className="landing-btn-primary landing-register-submit w-full rounded-full font-semibold text-white disabled:opacity-60 sm:col-span-2"
                >
                  {loading ? c.signingUp : c.signupSubmit}
                </button>
              </form>
            )}

            {message && (
              <p className="mt-4 text-sm font-medium text-[#8a4b2a]">{message}</p>
            )}

            <p className="landing-auth-switch mt-6 text-sm text-[#4a4e4a]">
              {mode === 'login' ? (
                <>
                  {c.noAccount}{' '}
                  <Link href={signupHref} className="font-semibold text-[#2f312f] underline-offset-2 hover:underline">
                    {c.signupTab}
                  </Link>
                </>
              ) : (
                <>
                  {c.haveAccount}{' '}
                  <Link href={loginHref} className="font-semibold text-[#2f312f] underline-offset-2 hover:underline">
                    {c.loginTab}
                  </Link>
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
