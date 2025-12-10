import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';

export async function GET(_req: Request, ctx: { params: Promise<{ moduleId: string }> }) {
  const { moduleId } = await ctx.params;
  const cookieStore = await cookies();
  const session = cookieStore.get('session')?.value ?? '';
  const email = getSessionEmailFromCookie(session);
  if (!email) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  const user = await prisma.user.findFirst({ where: { email } });
  if (!user) return NextResponse.json({ ok: false, error: 'User not found' }, { status: 404 });
  try {
    const progress = await prisma.moduleProgress.findFirst({ where: { userId: user.id, moduleId } });
    return NextResponse.json({ ok: true, progress });
  } catch (e: any) {
    if (e?.code === 'P2021') {
      // Table does not exist – treat as no progress recorded yet
      return NextResponse.json({ ok: true, progress: null });
    }
    return NextResponse.json({ ok: false, error: 'Failed to load progress' }, { status: 500 });
  }
}

export async function POST(req: Request, ctx: { params: Promise<{ moduleId: string }> }) {
  const { moduleId } = await ctx.params;
  const cookieStore = await cookies();
  const session = cookieStore.get('session')?.value ?? '';
  const email = getSessionEmailFromCookie(session);
  if (!email) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  const user = await prisma.user.findFirst({ where: { email } });
  if (!user) return NextResponse.json({ ok: false, error: 'User not found' }, { status: 404 });

  const body = await req.json().catch(() => ({}));
  const action = String(body?.action ?? 'confirm');
  const viaModal = body?.viaModal === true;
  const now = new Date();

  // Upsert by user+module
  try {
    const existing = await prisma.moduleProgress.findFirst({ where: { userId: user.id, moduleId } });
    if (!existing) {
      const created = await prisma.moduleProgress.create({
        data: {
          userId: user.id,
          moduleId,
          scrolledToEndAt: action === 'scroll' || action === 'confirm' ? now : null,
          confirmedReadAt: action === 'confirm' ? now : null,
          viaModal: !!viaModal,
        },
      });
      return NextResponse.json({ ok: true, progress: created });
    }

    const updated = await prisma.moduleProgress.update({
      where: { id: existing.id },
      data: {
        scrolledToEndAt: action === 'scroll' || action === 'confirm' ? (existing.scrolledToEndAt ?? now) : existing.scrolledToEndAt,
        confirmedReadAt: action === 'confirm' ? (existing.confirmedReadAt ?? now) : existing.confirmedReadAt,
        viaModal: existing.viaModal || !!viaModal,
      },
    });
    return NextResponse.json({ ok: true, progress: updated });
  } catch (e: any) {
    if (e?.code === 'P2021') {
      // Table missing – acknowledge confirmation without persisting
      return NextResponse.json({ ok: true, progress: null });
    }
    return NextResponse.json({ ok: false, error: 'Failed to save progress' }, { status: 500 });
  }
}

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';


