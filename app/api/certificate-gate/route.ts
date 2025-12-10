import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';
import { listEntries } from '@/lib/db';

export async function GET() {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? '';
  if (!userId) return NextResponse.json({ unlocked: false });
  try {
    const relations = await listEntries<{ type?: string; unlocked?: boolean }>(userId, 'relations', { order: 'desc', limit: 50 });
    const flag = relations.find((r) => (r.payload?.type ?? '') === 'certificate_unlock');
    const unlocked = !!flag?.payload?.unlocked;
    return NextResponse.json({ unlocked });
  } catch {
    return NextResponse.json({ unlocked: false });
  }
}

export const dynamic = 'force-dynamic';


