import { NextResponse } from 'next/server';

export async function POST() {
  const res = NextResponse.json({ ok: true });
  try {
    // Prefer delete when available
    res.cookies.delete('session');
  } catch {
    // Fallback for environments without delete
    res.cookies.set('session', '', { path: '/', maxAge: 0 });
  }
  return res;
}


