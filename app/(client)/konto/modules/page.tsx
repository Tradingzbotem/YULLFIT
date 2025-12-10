"use client";

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';

interface ModuleMeta {
  id: string;
  title: string;
  order: number;
  slug: string;
}

export default function ModulesPage() {
  const sp = useSearchParams();
  const [lang, setLang] = useState<'PL' | 'EN' | 'RU'>('PL');
  useEffect(() => {
    const qp = (sp.get('lang') ?? '').toLowerCase();
    let l = qp === 'pl' || qp === 'en' || qp === 'ru' ? qp : '';
    if (!l && typeof document !== 'undefined') {
      const m = document.cookie.match(/(?:^|; )lang=([^;]+)/);
      if (m) {
        try { l = decodeURIComponent(m[1]).toLowerCase(); } catch { l = m[1].toLowerCase(); }
      }
    }
    const up = (l || 'pl').toUpperCase() as 'PL' | 'EN' | 'RU';
    setLang(up);
  }, [sp]);
  const [modules, setModules] = useState<ModuleMeta[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(`/api/modules?lang=${encodeURIComponent(lang)}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error('Failed');
        setModules(data as ModuleMeta[]);
      })
      .catch(() => setError('Failed to load modules'))
      .finally(() => setLoading(false));
  }, [lang]);

  const sorted = useMemo(
    () => [...modules].sort((a, b) => a.order - b.order),
    [modules]
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          Dostępne moduły
        </h1>
        <p className="mt-2 text-white/70">Wybierz poziom i przejdź do treści.</p>
        <IntroBlock lang={lang} />
      </header>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-2xl border border-white/10 bg-white/5"
            />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-500/40 bg-red-500/10 p-4">
          <p className="font-medium">{error}</p>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((mod) => {
            const numericId = mod.id.match(/\d+/)?.[0] ?? String(mod.order);
            return (
              <li key={mod.id}>
                <a
                  href={`/konto/modules/${numericId}?lang=${lang}`}
                  className="group block rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-white/20 hover:bg-white/10"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-yellow-400/20 text-yellow-200 font-bold">
                      {mod.order}
                    </div>
                    <span className="mt-1 text-sm text-white/60 group-hover:text-white/70">
                      {lang}
                    </span>
                  </div>
                  <h2 className="mt-3 line-clamp-2 text-lg font-semibold">
                    {mod.title}
                  </h2>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm text-white/70">
                    <span>Przejdź</span>
                    <span aria-hidden>→</span>
                  </div>
                </a>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  );
}


function IntroBlock({ lang }: { lang: 'PL' | 'EN' | 'RU' }) {
  const copy = {
    PL: {
      title: 'Czym są moduły YullFit?',
      text1: 'To 10 praktycznych modułów prowadzonych krok po kroku — teoria i zadania, które realnie wdrażasz w życie.',
      text2: 'Po każdym module rozwiąż krótki quiz. Wynik co najmniej 60% potwierdza zaliczenie.',
      text3: 'Po przejściu całego programu trener może odblokować możliwość pobrania certyfikatu ukończenia kursu YullFit (opcja płatna).',
      cta: 'Jak zdobyć certyfikat',
    },
    EN: {
      title: 'What are YullFit modules?',
      text1: '10 step-by-step modules with practical lessons you can apply immediately.',
      text2: 'After each module complete a short quiz. A score of at least 60% confirms completion.',
      text3: 'After finishing the entire program your coach can unlock the YullFit certificate (paid option).',
      cta: 'How to get the certificate',
    },
    RU: {
      title: 'Что такое модули YullFit?',
      text1: '10 практических модулей шаг за шагом — теория и задания для реального внедрения.',
      text2: 'После каждого модуля короткий тест. Результат от 60% считается зачётом.',
      text3: 'После прохождения всей программы тренер может открыть доступ к сертификату YullFit (платная опция).',
      cta: 'Как получить сертификат',
    },
  } as const;
  const t = copy[lang] ?? copy.PL;
  return (
    <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-br from-violet-600/10 via-fuchsia-600/5 to-indigo-600/10 p-5 md:p-6">
      <h2 className="text-lg font-semibold">{t.title}</h2>
      <ul className="mt-3 space-y-2 text-white/80">
        <li className="flex items-start gap-2"><span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-400" />{t.text1}</li>
        <li className="flex items-start gap-2"><span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-400" />{t.text2}</li>
        <li className="flex items-start gap-2"><span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-400" />{t.text3}</li>
      </ul>
      <div className="mt-4">
        <a href="/konto/certyfikat" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-sm text-white/80 hover:bg-white/10">{t.cta} <span aria-hidden>→</span></a>
      </div>
    </div>
  );
}

