// ADMIN CLIENTS LIST: read-only endpoint to list clients with basic metadata
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie, isAdminEmail } from '@/lib/yullfit/utils';
import { prisma } from '@/lib/prisma';
import { listEntries } from '@/lib/db';

type SortKey = 'registeredAt' | 'lastActive' | 'email';
type Order = 'asc' | 'desc';

export async function GET(req: Request) {
  const cookieStore = await cookies();
  const session = cookieStore.get('session')?.value ?? '';
  const email = getSessionEmailFromCookie(session);
  if (!isAdminEmail(email ?? '')) return NextResponse.json({ ok: false }, { status: 401 });

  const url = new URL(req.url);
  const query = (url.searchParams.get('query') ?? '').trim();
  const page = Math.max(1, parseInt(url.searchParams.get('page') ?? '1', 10) || 1);
  const limit = Math.max(1, Math.min(100, parseInt(url.searchParams.get('limit') ?? '20', 10) || 20));
  const sort = (url.searchParams.get('sort') as SortKey) || 'registeredAt';
  const order = (url.searchParams.get('order') as Order) || 'desc';

  const where = query
    ? { OR: [{ email: { contains: query, mode: 'insensitive' as const } }, { name: { contains: query, mode: 'insensitive' as const } }] }
    : {};

  // For DB sorting when possible
  const orderBy = sort === 'email' ? { email: order } : sort === 'registeredAt' ? { createdAt: order } : undefined;

  const [total, users] = await Promise.all([
    prisma.user.count({ where: where as any }),
    prisma.user.findMany({ where: where as any, orderBy: (orderBy as any) ?? { createdAt: order }, skip: (page - 1) * limit, take: limit }),
  ]);

  // Compute lastMeasurementDate and lastActive per user based on existing tables
  async function enrich(u: { email: string; name: string | null; createdAt: Date }) {
    const userId = u.email; // our user_id keys use email as ID space
    const [m1, c1, t1, n1] = await Promise.all([
      listEntries(userId, 'measures', { order: 'desc', limit: 1 }),
      listEntries(userId, 'chat', { order: 'desc', limit: 1 }),
      listEntries(userId, 'trainings', { order: 'desc', limit: 1 }),
      listEntries(userId, 'notes', { order: 'desc', limit: 1 }),
    ]);
    const lastMeasurementDate = m1[0]?.created_at ?? null;
    // lastActive from available sources; TODO: include foods/diet and other tables if needed
    const candidates = [m1[0]?.created_at, c1[0]?.created_at, t1[0]?.created_at, n1[0]?.created_at].filter(Boolean) as string[];
    const lastActive = candidates.length ? candidates.sort((a, b) => (a < b ? 1 : -1))[0] : null;
    const unreadMessages = 0; // TODO: wire unread count when available
    return {
      id: userId,
      email: userId,
      name: u.name,
      registeredAt: u.createdAt.toISOString(),
      lastActive,
      lastMeasurementDate,
      unreadMessages,
    };
  }

  const items = await Promise.all(users.map(enrich));

  // If sorting by lastActive, do client-side sort for the page slice
  let sorted = items;
  if (sort === 'lastActive') {
    sorted = items.slice().sort((a, b) => {
      const av = a.lastActive ?? '';
      const bv = b.lastActive ?? '';
      if (av === bv) return 0;
      return order === 'asc' ? (av < bv ? -1 : 1) : (av > bv ? -1 : 1);
    });
  }

  return NextResponse.json({ ok: true, page, limit, total, items: sorted });
}

export const dynamic = 'force-dynamic';


