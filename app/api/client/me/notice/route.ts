// CLIENT NOTICE: endpoint exposing the latest coach/admin note to the logged-in client
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';
import { listEntries } from '@/lib/db';

type NoticeResponse = {
  ok: true;
  notice?: {
    id: string;
    date: string; // ISO
    title?: string | null;
    content: string;
    author?: string | null;
  };
} | { ok: false };

export async function GET(): Promise<NextResponse<NoticeResponse>> {
  // Resolve current user from session cookie
  const cookieStore = await cookies();
  const session = cookieStore.get('session')?.value ?? '';
  const userId = getSessionEmailFromCookie(session);
  if (!userId) return NextResponse.json({ ok: true });

  try {
    // Latest client-facing note saved by admin
    const notes = await listEntries<{ date: string; text: string }>(userId, 'notes', { order: 'desc', limit: 1 });
    const latest = notes[0];
    if (!latest) return NextResponse.json({ ok: true });

    // Map to public response; title/author not present in current schema
    const body: NoticeResponse = {
      ok: true,
      notice: {
        id: latest.id,
        // Prefer created_at (ISO) for the banner date per spec
        date: latest.created_at,
        title: null,
        content: String(latest.payload?.text ?? ''),
        author: null,
      },
    };
    return NextResponse.json(body);
  } catch {
    // Fail closed: do not crash client UI; simply indicate failure
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}

export const dynamic = 'force-dynamic';



