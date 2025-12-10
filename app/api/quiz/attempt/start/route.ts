import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const moduleId = String(body?.moduleId ?? '');
  const lang = String(body?.lang ?? 'pl') as 'pl' | 'en' | 'ru';
  if (!moduleId) return NextResponse.json({ ok: false, error: 'Invalid payload' }, { status: 400 });

  const cookieStore = await cookies();
  const session = cookieStore.get('session')?.value ?? '';
  const email = getSessionEmailFromCookie(session);
  if (!email) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  const user = await prisma.user.findFirst({ where: { email } });
  if (!user) return NextResponse.json({ ok: false, error: 'User not found' }, { status: 404 });
  try {
    const attempt = await prisma.quizAttempt.create({
      data: { userId: user.id, moduleId, lang },
    });
    return NextResponse.json({ ok: true, attemptId: attempt.id, startedAt: attempt.startedAt });
  } catch (e: any) {
    if (e?.code === 'P2021') {
      // Table missing – allow quiz to proceed without tracking attempts
      return NextResponse.json({ ok: true, attemptId: null, startedAt: new Date().toISOString() });
    }
    return NextResponse.json({ ok: false, error: 'Failed to start attempt' }, { status: 500 });
  }
}

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';


