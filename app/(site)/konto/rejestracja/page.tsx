// app/(site)/konto/rejestracja/page.tsx
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';

export default function RegisterPage() {
  const { t } = useI18n();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const formValid = useMemo(() => {
    if (!name || !surname || !email || !phone || !password || !confirmPassword) return false;
    if (password.length < 8) return false;
    if (password !== confirmPassword) return false;
    return true;
  }, [name, surname, email, phone, password, confirmPassword]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name, surname, phone, country }),
      });
      const data = (await res.json().catch(() => ({}))) as { next?: string; error?: string };
      if (!res.ok) {
        throw new Error(data?.error || 'Rejestracja nie powiodła się');
      }
      router.push(typeof data?.next === 'string' ? data.next : '/konto?onboarding=1');
    } catch (err) {
      setMessage((err as Error)?.message || 'Rejestracja nie powiodła się');
    } finally {
      setLoading(false);
      // Keep message if set in catch; do not overwrite
    }
  }

  return (
    <main className="mx-auto mt-10 max-w-2xl px-6 pb-24">
      <div className="rounded-2xl border border-white/15 bg-black/30 backdrop-blur-lg p-6 md:p-8 shadow">
        <h1 className="text-2xl font-bold mb-1">{t('nav.signup') as string}</h1>
        <p className="text-sm text-gray-300 mb-6">Załóż nowe konto</p>

        <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div>
            <label className="block text-sm mb-1" htmlFor="name">Imię</label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm mb-1" htmlFor="surname">Nazwisko</label>
            <input
              id="surname"
              type="text"
              required
              value={surname}
              onChange={(e) => setSurname(e.target.value)}
              className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm mb-1" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm mb-1" htmlFor="phone">Telefon</label>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              pattern="[0-9 +()-]{6,}"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm mb-1" htmlFor="country">Kraj</label>
            <input
              id="country"
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Polska"
            />
          </div>
          <div>
            <label className="block text-sm mb-1" htmlFor="password">Hasło</label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 pr-12 outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Minimum 8 znaków"
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-300 hover:text-white"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Ukryj hasło' : 'Pokaż hasło'}
              >
                {showPassword ? 'Ukryj' : 'Pokaż'}
              </button>
            </div>
            <p className="mt-1 text-xs text-gray-400">Co najmniej 8 znaków.</p>
          </div>
          <div>
            <label className="block text-sm mb-1" htmlFor="confirm">Powtórz hasło</label>
            <div className="relative">
              <input
                id="confirm"
                type={showConfirm ? 'text' : 'password'}
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 pr-12 outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-300 hover:text-white"
                onClick={() => setShowConfirm((s) => !s)}
                aria-label={showConfirm ? 'Ukryj hasło' : 'Pokaż hasło'}
              >
                {showConfirm ? 'Ukryj' : 'Pokaż'}
              </button>
            </div>
            {confirmPassword && password !== confirmPassword && (
              <p className="mt-1 text-xs text-red-300">Hasła nie są takie same.</p>
            )}
          </div>
          <button
            type="submit"
            disabled={loading || !formValid}
            className="md:col-span-2 w-full bg-gradient-to-r from-amber-500 to-orange-500 text-black font-semibold px-4 py-2 rounded-lg transition hover:to-amber-600 disabled:opacity-60"
          >
            {loading ? 'Rejestrowanie…' : (t('nav.signup') as string)}
          </button>
        </form>

        {message && (
          <p className="mt-4 text-sm text-amber-300">{message}</p>
        )}

        <p className="mt-6 text-sm text-gray-300">
          Masz już konto?{' '}
          <Link href="/konto/logowanie" className="text-amber-400 hover:text-amber-300 font-semibold">{t('nav.login') as string}</Link>
        </p>
      </div>
    </main>
  );
}


