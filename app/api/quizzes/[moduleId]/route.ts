import { getQuizByModuleId } from '@/lib/api';
import { dedupeQuestions, shuffle } from '@/lib/quiz-utils';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

// GET /api/quizzes/{moduleId}?lang=EN|PL|RU
export async function GET(request: NextRequest, { params }: { params: Promise<{ moduleId: string }> }) {
  const { moduleId } = await params;
  const url = new URL(request.url);
  const lang = url.searchParams.get('lang') || 'EN';
  let quiz;
  try {
    quiz = getQuizByModuleId(moduleId, lang);
  } catch (e) {
    return NextResponse.json(
      {
        error: 'Quiz not found',
        message: `Quiz file missing for module ${moduleId} (${lang}).`,
      },
      { status: 404 }
    );
  }

  if (!Array.isArray(quiz)) {
    return NextResponse.json({ error: 'Quiz not found', message: 'Invalid quiz format' }, { status: 404 });
  }

  // Deduplicate and shuffle before returning to clients.
  const deduped = dedupeQuestions(quiz as any);
  const shuffled = shuffle(deduped);

  if (shuffled.length < 30) {
    return NextResponse.json(
      {
        error: 'Incomplete quiz',
        message: `Module ${moduleId} has only ${shuffled.length} unique questions; a complete quiz requires 30.`,
      },
      { status: 400 }
    );
  }

  return NextResponse.json(shuffled);
}


