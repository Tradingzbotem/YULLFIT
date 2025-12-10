import { NextResponse } from 'next/server';
import fs from 'node:fs/promises';
import path from 'node:path';
import { getQuizByModuleId } from '@/lib/api';
import { dedupeQuestions, shuffle } from '@/lib/quiz-utils';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';
import { prisma } from '@/lib/prisma';

type QuizItem = {
  question: string;
  options: string[];
  correctAnswer: number; // index
};

function generateCertNumber(userId: string, moduleId: string) {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const short = userId.slice(0, 6).toUpperCase();
  return `YF-${String(moduleId).toUpperCase()}-${y}${m}${d}-${short}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { moduleId, lang, answers, attemptId } = body as {
      moduleId: string;
      lang: 'pl' | 'en' | 'ru';
      answers: number[]; // selected indices
      attemptId?: string;
    };

    if (!moduleId || !lang || !Array.isArray(answers)) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    const cookieStore = await cookies();
    const session = cookieStore.get('session')?.value ?? '';
    const email = getSessionEmailFromCookie(session);
    if (!email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    let user: { id: string } | null = null;
    try {
      user = await prisma.user.findFirst({ where: { email } });
    } catch (e: any) {
      // If DB is down or table missing, proceed without persistence
      user = null;
    }
    if (!user) {
      // Continue to compute and return result for UX, but without persistence/cert
      // Load quiz from public
      const filePath = path.join(process.cwd(), 'public', 'content', 'modules', String(moduleId), `quiz-${lang}.json`);
      const raw = await fs.readFile(filePath, 'utf8');
      const quiz: QuizItem[] = JSON.parse(raw);
      if (answers.length !== quiz.length) {
        return NextResponse.json({ error: 'Answers length mismatch' }, { status: 400 });
      }
      let correct = 0;
      quiz.forEach((q, i) => { if (answers[i] === q.correctAnswer) correct++; });
      const score = Math.round((correct / quiz.length) * 100);
      return NextResponse.json({ ok: true, score, correct, total: quiz.length, attempts: 1, certificate: null });
    }

    // Load quiz — prefer canonical source (materiały via getQuizByModuleId), fallback to content path
    let quiz: QuizItem[] = [];
    const langUpper = String(lang ?? 'EN').toUpperCase();
    try {
      quiz = getQuizByModuleId(moduleId, langUpper) as QuizItem[];
    } catch {
      try {
        const filePath = path.join(process.cwd(), 'public', 'content', 'modules', String(moduleId), `quiz-${lang}.json`);
        const raw = await fs.readFile(filePath, 'utf8');
        quiz = JSON.parse(raw);
      } catch {
        quiz = [];
      }
    }
    // Apply same dedupe+shuffle to match the quiz delivered to clients
    try {
      const unique = dedupeQuestions(quiz as any) as QuizItem[];
      quiz = shuffle(unique) as QuizItem[];
    } catch { /* ignore */ }

    if (answers.length !== quiz.length) {
      return NextResponse.json({ error: 'Answers length mismatch' }, { status: 400 });
    }

    // Calculate score
    let correct = 0;
    quiz.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) correct++;
    });
    const score = Math.round((correct / quiz.length) * 100);

    // Read existing best result if any
    let existing: any = null;
    try {
      existing = await prisma.userQuizResult.findUnique({
        where: { userId_moduleId_lang: { userId: user.id, moduleId, lang } as any },
      });
    } catch (e: any) {
      try {
        existing = await prisma.userQuizResult.findFirst({ where: { userId: user.id, moduleId, lang } });
      } catch {
        // Table missing or connection issue: skip persistence entirely
        existing = null;
      }
    }

    let attempts = 1;
    if (existing) attempts = (existing.attempts ?? 0) + 1;

    const toSave = existing
      ? score > (existing.score ?? 0)
        ? { score, answers, attempts }
        : { attempts }
      : { userId: user.id, moduleId, lang, score, answers, attempts };

    try {
      const saved = existing
        ? await prisma.userQuizResult.update({
          where: existing.id ? { id: existing.id } : { userId_moduleId_lang: { userId: user.id, moduleId, lang } as any },
          data: toSave,
        })
        : await prisma.userQuizResult.create({ data: toSave as any });
      // no-op, we don't need saved directly below
    } catch {
      // ignore persistence errors
    }

    // Update attempt if provided
    if (attemptId) {
      try {
        await prisma.quizAttempt.update({
          where: { id: attemptId },
          data: { completedAt: new Date(), score, total: quiz.length },
        });
      } catch { /* ignore */ }
    }

    // Certificate issuance
    const PASS_THRESHOLD = 80;
    let certificate: { certNumber: string } | null = null;
    if (score >= PASS_THRESHOLD) {
      try {
        const already = await prisma.certificate.findFirst({ where: { userId: user.id, moduleId, lang } });
        if (!already) {
          const certNumber = generateCertNumber(user.id, moduleId);
          const cert = await prisma.certificate.create({
            data: { userId: user.id, moduleId, lang, score, certNumber },
          });
          certificate = { certNumber: cert.certNumber };
        }
      } catch {
        // ignore certificate persistence errors
      }
    }

    return NextResponse.json({ ok: true, score, correct, total: quiz.length, attempts, certificate });
  } catch (e) {
    console.error('quiz/submit error', e);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';



