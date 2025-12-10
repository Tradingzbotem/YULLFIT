"use client";

import { useEffect, useState } from 'react';
import { dedupeQuestions, shuffle } from '@/lib/quiz-utils';

type QuizItem = {
  question: string;
  options: string[];
  correctAnswer: number;
};

export function QuizLoader({ moduleId, lang }: { moduleId: string; lang: string }) {
  const [questions, setQuestions] = useState<QuizItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setQuestions(null);
    fetch(`/api/quizzes/${moduleId}?lang=${encodeURIComponent(lang)}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok || data?.error) {
          setError(data?.message || 'Quiz unavailable');
          return;
        }
        try {
          const unique = dedupeQuestions(data as any);
          setQuestions(shuffle(unique) as any);
        } catch {
          setQuestions(data);
        }
      })
      .catch(() => setError('Quiz unavailable'))
      .finally(() => setLoading(false));
  }, [moduleId, lang]);

  if (loading) return <p>Loading…</p>;
  if (error)
    return (
      <div>
        <h1>Quiz niedostępny</h1>
        <p>{error}</p>
      </div>
    );
  if (!questions) return null;

  return (
    <div>
      <h1>Quiz</h1>
      <p>Pytania: {questions.length}</p>
      {/* Render your quiz UI here using questions */}
    </div>
  );
}


