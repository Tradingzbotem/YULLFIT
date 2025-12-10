import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import fs from 'node:fs/promises';
import path from 'node:path';
import { getQuizByModuleId } from '@/lib/api';
import { dedupeQuestions, shuffle } from '@/lib/quiz-utils';

type QuizItem = { question: string; options: string[]; correctAnswer: number };

export async function POST(req: Request, ctx: { params: Promise<{ attemptId: string }> }) {
  const { attemptId } = await ctx.params;
  const body = await req.json().catch(() => ({}));
  const action = String(body?.action ?? 'start'); // 'start' | 'answer'
  const questionIndex = Number(body?.questionIndex);
  if (!Number.isInteger(questionIndex) || questionIndex < 0) {
    return NextResponse.json({ ok: false, error: 'Invalid questionIndex' }, { status: 400 });
  }

  let attempt: { id: string; moduleId: string; lang: string } | null = null;
  try {
    attempt = await prisma.quizAttempt.findUnique({ where: { id: attemptId } });
  } catch (e: any) {
    // Table missing or DB unavailable – allow stateless logging no-op
    attempt = null;
  }
  if (!attempt) {
    // No server-side state available, return no-op success to let UI proceed
    return NextResponse.json({ ok: true, noop: true });
  }

  if (action === 'start') {
    // create or no-op if exists
    const existing = await prisma.quizAttemptQuestion.findUnique({ where: { attemptId_questionIndex: { attemptId, questionIndex } as any } }).catch(async () => {
      return prisma.quizAttemptQuestion.findFirst({ where: { attemptId, questionIndex } });
    });
    if (existing) {
      return NextResponse.json({ ok: true, questionId: existing.id, already: true });
    }
    try {
      const created = await prisma.quizAttemptQuestion.create({
        data: {
          attemptId,
          questionIndex,
          questionStartedAt: new Date(),
          status: 'started',
        },
      });
      return NextResponse.json({ ok: true, questionId: created.id });
    } catch {
      return NextResponse.json({ ok: true, noop: true });
    }
  }

  if (action === 'answer') {
    const selectedOption = (typeof body?.selectedOption === 'number') ? (body.selectedOption as number) : null;
    // Load quiz to compute correctness — try canonical source first (materiały via getQuizByModuleId),
    // fall back to public/content/modules JSON. Apply the same dedupe+shuffle as API to ensure indices match.
    let quiz: QuizItem[] = [];
    const langUpper = String(attempt.lang ?? 'EN').toUpperCase();
    try {
      quiz = getQuizByModuleId(attempt.moduleId, langUpper) as QuizItem[];
    } catch {
      try {
        const filePath = path.join(process.cwd(), 'public', 'content', 'modules', String(attempt.moduleId), `quiz-${attempt.lang}.json`);
        const raw = await fs.readFile(filePath, 'utf8');
        quiz = JSON.parse(raw);
      } catch {
        quiz = [];
      }
    }
    // Ensure same dedupe and shuffle order as /api/quizzes
    try {
      const unique = dedupeQuestions(quiz as any) as QuizItem[];
      quiz = shuffle(unique) as QuizItem[];
    } catch { /* keep original */ }
    const correctAnswer = quiz[questionIndex]?.correctAnswer;
    const status = (selectedOption == null || selectedOption === -1)
      ? 'timeout'
      : (selectedOption === correctAnswer ? 'correct' : 'incorrect');

    // upsert question row
    let row = null as null | { id: string };
    try {
      row = await prisma.quizAttemptQuestion.upsert({
        where: { attemptId_questionIndex: { attemptId, questionIndex } as any },
        update: {
          answeredAt: new Date(),
          selectedOption: selectedOption ?? null,
          status,
        },
        create: {
          attemptId,
          questionIndex,
          questionStartedAt: new Date(),
          answeredAt: new Date(),
          selectedOption: selectedOption ?? null,
          status,
        },
      });
    } catch {
      // Fallback if composite unique not available in client
      const existing = await prisma.quizAttemptQuestion.findFirst({ where: { attemptId, questionIndex } });
      if (existing) {
        row = await prisma.quizAttemptQuestion.update({ where: { id: existing.id }, data: { answeredAt: new Date(), selectedOption: selectedOption ?? null, status } });
      } else {
        try {
          row = await prisma.quizAttemptQuestion.create({ data: { attemptId, questionIndex, questionStartedAt: new Date(), answeredAt: new Date(), selectedOption: selectedOption ?? null, status } });
        } catch {
          // If still failing, return no-op
          return NextResponse.json({ ok: true, status, correctAnswer, noop: true });
        }
      }
    }

    return NextResponse.json({ ok: true, status, correctAnswer, questionId: row!.id });
  }

  return NextResponse.json({ ok: false, error: 'Invalid action' }, { status: 400 });
}

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';


