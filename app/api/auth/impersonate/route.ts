import { NextResponse } from 'next/server';

type ImpersonateBody = { clientEmail?: string };

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as ImpersonateBody;
  const { clientEmail } = body ?? {};
  const allowed = (process.env.COACH_EMAILS ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const cookie = (req.headers.get('cookie') ?? '');
  try {
    const parts = cookie.split(/;\s*/);
    const session = parts.find((p) => p.startsWith('session='));
    const val = session ? decodeURIComponent(session.split('=')[1] ?? '') : '';
    const parsed = val ? JSON.parse(val) : {};
    const email = typeof parsed?.email === 'string' ? parsed.email : '';
    if (!allowed.includes(email)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
  } catch {
    return NextResponse.json({ error: 'Invalid session' }, { status: 400 });
  }
  if (typeof clientEmail !== 'string' || !clientEmail.includes('@')) {
    return NextResponse.json({ error: 'Invalid clientEmail' }, { status: 400 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set('session', JSON.stringify({ email: clientEmail }), {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}


