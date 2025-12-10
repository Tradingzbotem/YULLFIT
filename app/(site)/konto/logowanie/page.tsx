// app/(site)/konto/logowanie/page.tsx
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useI18n } from '@/lib/i18n';

export default function LoginPage() {
  const { t } = useI18n();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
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
    } catch (_err) {
      setMessage('Nie udało się zalogować. Spróbuj ponownie.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto mt-10 max-w-md px-6 pb-24">
      <div className="rounded-2xl border border-white/15 bg-black/30 backdrop-blur-lg p-6 shadow">
        <h1 className="text-2xl font-bold mb-1">{t('nav.login') as string}</h1>
        <p className="text-sm text-gray-300 mb-6">Wróć do swojego konta</p>

        <form onSubmit={onSubmit} className="space-y-4">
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
            <label className="block text-sm mb-1" htmlFor="password">Hasło</label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-black font-semibold px-4 py-2 rounded-lg transition hover:to-amber-600 disabled:opacity-60"
          >
            {loading ? 'Logowanie…' : (t('nav.login') as string)}
          </button>
        </form>

        {message && (
          <p className="mt-4 text-sm text-amber-300">{message}</p>
        )}

        <p className="mt-6 text-sm text-gray-300">
          Nie masz konta?{' '}
          <Link href="/konto/rejestracja" className="text-amber-400 hover:text-amber-300 font-semibold">{t('nav.signup') as string}</Link>
        </p>
      </div>
    </main>
  );
}


