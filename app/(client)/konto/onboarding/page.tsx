'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

type Goal = 'lose_weight' | 'gain_weight' | 'build_muscle' | 'recompose' | 'other';

export default function OnboardingPage() {
  const router = useRouter();
  const formRef = React.useRef<HTMLFormElement | null>(null);
  const [weightKg, setWeightKg] = React.useState('');
  const [waistCm, setWaistCm] = React.useState('');
  const [hipsCm, setHipsCm] = React.useState('');
  const [chestCm, setChestCm] = React.useState('');
  const [trainingAge, setTrainingAge] = React.useState(''); // years
  const [goal, setGoal] = React.useState<Goal | ''>('');
  const [bio, setBio] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const formValid = Boolean(
    weightKg && waistCm && hipsCm && chestCm && trainingAge && goal && bio.trim().length >= 10
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formValid) {
      // Pokaż natywne komunikaty walidacji przeglądarki
      formRef.current?.reportValidity();
      setError('Uzupełnij wszystkie pola i wpisz krótki opis (min. 10 znaków).');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/profile/baseline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          weightKg: Number(weightKg),
          waistCm: Number(waistCm),
          hipsCm: Number(hipsCm),
          chestCm: Number(chestCm),
          trainingAgeYears: Number(trainingAge),
          goal,
          bio: bio.trim(),
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error((data && data.error) || 'Nie udało się zapisać');
      }
      router.push('/konto');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-10 text-white">
      <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-md">
        <h1 className="text-2xl font-bold">Uzupełnij informacje startowe</h1>
        <p className="mt-1 text-sm text-white/70">Formularz jest obowiązkowy przed korzystaniem z panelu.</p>

        <form ref={formRef} onSubmit={onSubmit} className="mt-6 grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm mb-1" htmlFor="weight">Waga (kg)</label>
            <input id="weight" type="number" min="20" max="400" step="0.1" required value={weightKg} onChange={(e) => setWeightKg(e.target.value)} className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm mb-1" htmlFor="waist">Talia (cm)</label>
              <input id="waist" type="number" min="30" max="250" step="0.5" required value={waistCm} onChange={(e) => setWaistCm(e.target.value)} className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <div>
              <label className="block text-sm mb-1" htmlFor="hips">Biodra (cm)</label>
              <input id="hips" type="number" min="30" max="250" step="0.5" required value={hipsCm} onChange={(e) => setHipsCm(e.target.value)} className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <div>
              <label className="block text-sm mb-1" htmlFor="chest">Klatka piersiowa (cm)</label>
              <input id="chest" type="number" min="30" max="250" step="0.5" required value={chestCm} onChange={(e) => setChestCm(e.target.value)} className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1" htmlFor="trainingAge">Staż treningowy (lata)</label>
              <input id="trainingAge" type="number" min="0" max="60" step="0.5" required value={trainingAge} onChange={(e) => setTrainingAge(e.target.value)} className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <div>
              <label className="block text-sm mb-1" htmlFor="goal">Cel</label>
              <select id="goal" required value={goal} onChange={(e) => setGoal(e.target.value as Goal)} className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500">
                <option value="" disabled>Wybierz cel</option>
                <option value="lose_weight">Schudnąć</option>
                <option value="gain_weight">Przytyć</option>
                <option value="build_muscle">Nabrać mięśni</option>
                <option value="recompose">Rekompozycja</option>
                <option value="other">Inne</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1" htmlFor="bio">Krótka informacja o sobie</label>
            <textarea id="bio" required minLength={10} rows={4} value={bio} onChange={(e) => setBio(e.target.value)} className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500" placeholder="Doświadczenie sportowe, przerwy, urazy, preferencje..." />
          </div>
          <button type="submit" disabled={loading} className="w-full rounded-lg bg-amber-500 px-4 py-2 text-black font-semibold hover:bg-amber-400 disabled:opacity-60">{loading ? 'Zapisywanie…' : 'Zapisz i przejdź dalej'}</button>
          {error && <p className="text-sm text-amber-300">{error}</p>}
        </form>
      </div>
    </main>
  );
}


