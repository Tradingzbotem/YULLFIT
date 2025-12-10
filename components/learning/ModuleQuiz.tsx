"use client";

import { useEffect, useMemo, useState } from 'react';

type QuizItem = {
  question: string;
  options: string[];
  correctAnswer: number; // nie używamy na froncie do oceny
};

export default function ModuleQuiz({
  moduleId,
  lang,
  passThreshold = 60,
}: {
  moduleId: string;
  lang: 'pl' | 'en' | 'ru';
  passThreshold?: number;
}) {
  const [loading, setLoading] = useState(true);
  const [quiz, setQuiz] = useState<QuizItem[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<null | {
    score: number;
    correct: number;
    total: number;
    attempts: number;
    certificate?: { certNumber: string } | null;
  }>(null);
  const [error, setError] = useState<string | null>(null);
  const PER_QUESTION_SECONDS = 30;
  const [remaining, setRemaining] = useState<number>(PER_QUESTION_SECONDS);
  const [attemptId, setAttemptId] = useState<string | null>(null);

  const t = useMemo(() => {
    const dict = {
      pl: {
        start: 'Rozpocznij',
        next: 'Dalej',
        finish: 'Zakończ quiz',
        pass: 'Gratulacje! Zaliczyłeś/zaliczyłaś ten moduł.',
        fail: 'Spróbuj ponownie, aby poprawić wynik.',
        score: 'Wynik',
        issued: 'Wystawiono certyfikat',
        certNo: 'Numer certyfikatu',
        retry: 'Rozwiąż ponownie',
        selectOption: 'Wybierz odpowiedź, aby przejść dalej.',
        continueNext: 'Przejdź do kolejnego modułu',
        programDone: 'To był ostatni moduł – gratulacje!'
      },
      en: {
        start: 'Start',
        next: 'Next',
        finish: 'Finish quiz',
        pass: 'Congratulations! You passed this module.',
        fail: 'Try again to improve your score.',
        score: 'Score',
        issued: 'Certificate issued',
        certNo: 'Certificate number',
        retry: 'Retake',
        selectOption: 'Select an option to continue.',
        continueNext: 'Continue to the next module',
        programDone: 'That was the last module – congrats!'
      },
      ru: {
        start: 'Начать',
        next: 'Дальше',
        finish: 'Завершить тест',
        pass: 'Поздравляем! Модуль пройден.',
        fail: 'Попробуйте снова, чтобы улучшить результат.',
        score: 'Результат',
        issued: 'Выдан сертификат',
        certNo: 'Номер сертификата',
        retry: 'Пройти заново',
        selectOption: 'Выберите вариант ответа, чтобы продолжить.',
        continueNext: 'Перейти к следующему модулю',
        programDone: 'Это был последний модуль – поздравляем!'
      },
    } as const;
    return dict[lang];
  }, [lang]);

  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        setLoading(true);
        setError(null);
        setResult(null);
        setIndex(0);
        setAnswers([]);
        // Request the quiz via API route which performs dedupe + shuffle server-side
        const res = await fetch(`/api/quizzes/${moduleId}?lang=${encodeURIComponent(lang.toUpperCase())}`, { cache: 'no-store' });
        if (!res.ok) throw new Error('Quiz not found');
        const data: QuizItem[] = await res.json();
        if (!alive) return;
        setQuiz(data);
        // Start a new attempt once quiz is ready
        try {
          const startRes = await fetch('/api/quiz/attempt/start', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ moduleId, lang }),
          });
          const startData = await startRes.json();
          if (startRes.ok && startData?.attemptId && alive) {
            setAttemptId(startData.attemptId as string);
          }
        } catch { /* ignore */ }
      } catch (e: any) {
        setError(e.message || 'Failed to load quiz');
      } finally {
        if (alive) setLoading(false);
      }
    }
    load();
    return () => {
      alive = false;
    };
  }, [moduleId, lang]);

  function selectOption(optIdx: number) {
    const next = [...answers];
    next[index] = optIdx;
    setAnswers(next);
  }

  // Log question start when index changes and attempt exists
  useEffect(() => {
    if (!attemptId) return;
    (async () => {
      try {
        await fetch(`/api/quiz/attempt/${encodeURIComponent(attemptId)}/question`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'start', questionIndex: index }),
        });
      } catch { /* ignore */ }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attemptId, index]);

  async function nextStep(selectedOverride?: number) {
    const selectedNow = (selectedOverride !== undefined) ? selectedOverride : answers[index];
    if (selectedNow === undefined) {
      setError(t.selectOption);
      return;
    }
    setError(null);
    // Log answer for this question
    if (attemptId) {
      try {
        await fetch(`/api/quiz/attempt/${encodeURIComponent(attemptId)}/question`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'answer', questionIndex: index, selectedOption: selectedNow }),
        });
      } catch { /* ignore */ }
    }
    if (index < quiz.length - 1) {
      setIndex((i) => i + 1);
    } else {
      setSubmitting(true);
      try {
        const res = await fetch('/api/quiz/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ moduleId, lang, answers, attemptId }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || 'Submit failed');
        setResult({
          score: data.score,
          correct: data.correct,
          total: data.total,
          attempts: data.attempts,
          certificate: data.certificate ?? null,
        });
      } catch (e: any) {
        setError(e.message || 'Submit error');
      } finally {
        setSubmitting(false);
      }
    }
  }

  // Timeout handling: auto-mark as incorrect (-1) and advance
  useEffect(() => {
    if (!quiz.length || result) return;
    setRemaining(PER_QUESTION_SECONDS);
    let cancelled = false;
    const interval = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          // If user hasn't answered, mark timeout
          if (!cancelled && answers[index] === undefined) {
            const next = [...answers];
            next[index] = -1; // invalid index -> always incorrect
            setAnswers(next);
            // advance to next question or submit, pass override to ensure logging
            Promise.resolve().then(() => { nextStep(-1); });
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => { cancelled = true; clearInterval(interval); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, quiz.length, result]);

  function restart() {
    setIndex(0);
    setAnswers([]);
    setResult(null);
    setError(null);
  }

  if (loading) {
    return (
      <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="h-4 w-32 animate-pulse rounded bg-white/10" />
        <div className="mt-4 grid gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-10 animate-pulse rounded-xl border border-white/10 bg-white/5" />
          ))}
        </div>
      </div>
    );
  }

  if (error && !quiz.length && !result) {
    return (
      <div className="mt-8 rounded-2xl border border-red-500/40 bg-red-500/10 p-6">
        <p className="font-medium">Quiz w przygotowaniu / błąd: {error}</p>
      </div>
    );
  }

  if (result) {
    const passed = result.score >= passThreshold;
    const match = moduleId.match(/(\d+)/);
    const currentNum = match ? Number(match[1]) : undefined;
    const nextNum = currentNum !== undefined ? currentNum + 1 : undefined;
    const hasNext = nextNum !== undefined && nextNum <= 10; // ograniczamy do 10 modułów
    const nextModuleId =
      match && nextNum !== undefined ? moduleId.replace(match[1], String(nextNum)) : undefined;
    return (
      <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="mb-4 text-xl font-semibold">
          {t.score}: {result.score}% ({result.correct}/{result.total})
        </div>
        {passed ? (
          <div className="mb-3 rounded-xl border border-green-500/40 bg-green-500/10 p-4">
            <div className="font-medium">{t.pass}</div>
            {result.certificate && (
              <div className="mt-2 text-sm opacity-90">
                {t.issued}: <span className="font-mono">{t.certNo}: {result.certificate.certNumber}</span>
              </div>
            )}
          </div>
        ) : (
          <div className="mb-3 rounded-xl border border-yellow-500/40 bg-yellow-500/10 p-4">
            <div className="font-medium">{t.fail}</div>
          </div>
        )}
        {passed ? (
          hasNext && nextModuleId ? (
            <a
              href={`/konto/modules/${nextModuleId}?lang=${lang}`}
              className="mt-2 inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2 hover:bg-white/10"
            >
              {t.continueNext}
              <span aria-hidden>→</span>
            </a>
          ) : (
            <div className="mt-2 text-sm opacity-80">{t.programDone}</div>
          )
        ) : (
          <button onClick={restart} className="mt-2 rounded-xl px-4 py-2 border border-white/15 hover:bg-white/10">
            {t.retry}
          </button>
        )}
      </div>
    );
  }

  const q = quiz[index];
  const selected = answers[index];

  return (
    <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="mb-2 flex items-center justify-between text-sm opacity-70">
        <span>
          {index + 1} / {quiz.length}
        </span>
        <div className="flex items-center gap-3">
          <span className="rounded-md border border-white/15 px-2 py-0.5 text-xs">{String(remaining).padStart(2, '0')}s</span>
          <span className="hidden sm:inline">{Math.round(((index + 1) / quiz.length) * 100)}%</span>
        </div>
      </div>
      <h3 className="mb-4 text-lg font-semibold">{q.question}</h3>
      <div className="grid gap-3">
        {q.options.map((opt, i) => {
          const active = selected === i;
          return (
            <button
              key={i}
              onClick={() => selectOption(i)}
              aria-pressed={active}
              className={[
                'group relative text-left rounded-xl border px-4 py-3 transition focus:outline-none focus:ring-2 focus:ring-yellow-300/40',
                active ? 'border-yellow-400/60 bg-yellow-400/10' : 'border-white/10 hover:bg-white/5',
              ].join(' ')}
            >
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/20 bg-white/5">
                <span className={[
                  'h-2.5 w-2.5 rounded-full transition',
                  active ? 'bg-yellow-300' : 'bg-transparent'
                ].join(' ')} />
              </span>
              <span className="pl-8 block">{opt}</span>
            </button>
          );
        })}
      </div>

      {error && <p className="mt-3 text-sm text-red-300">{error}</p>}

      <div className="mt-5 flex items-center justify-between">
        <div className="h-2 w-full overflow-hidden rounded bg-white/10">
          <div
            className="h-2 rounded bg-gradient-to-r from-yellow-200 via-yellow-300 to-yellow-400"
            style={{ width: `${Math.round(((index + 1) / quiz.length) * 100)}%` }}
          />
        </div>
        <button
          onClick={() => { void nextStep(); }}
          disabled={submitting}
          className="ml-4 shrink-0 rounded-xl border border-white/15 px-4 py-2 transition hover:bg-white/10 disabled:opacity-50"
        >
          {index < quiz.length - 1 ? t.next : t.finish}
        </button>
      </div>
    </div>
  );
}


