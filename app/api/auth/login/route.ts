import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie, isAdminEmail } from '@/lib/yullfit/utils';
import { DB_URL } from '@/lib/env';
// PROD FIX: używamy bcryptjs dla wstecznej kompatybilności
import bcrypt from 'bcryptjs';

// LOGIN HOTFIX: force Node runtime and dynamic SSR
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type LoginBody = { email?: string; password?: string };

// LOGIN HOTFIX: hash type helpers
const isBcrypt = (h: string) => typeof h === 'string' && /^\$2[aby]\$/.test(h);
// our legacy scrypt format is typically "scrypt:<salt>:<hex>"; allow raw hex just in case
const isScrypt = (h: string) => typeof h === 'string' && (h.startsWith('scrypt:') || /^[0-9a-f]{64,}$/i.test(h));

// LOGIN HOTFIX: scrypt verification (legacy)
async function verifyWithScrypt(plain: string, stored: string): Promise<boolean> {
  try {
    const { scrypt } = await import('crypto');
    const { promisify } = await import('util');
    const scryptAsync = promisify(scrypt);
    // stored either "scrypt:<salt>:<hex>" or just hex (fallback)
    if (stored.startsWith('scrypt:')) {
      const [, salt, hex] = stored.split(':');
      if (!salt || !hex) return false;
      const derived = (await scryptAsync(plain, salt, 64)) as Buffer;
      return derived.toString('hex') === hex;
    }
    const derived = (await scryptAsync(plain, 'legacy', 64)) as Buffer; // minimal fallback salt
    return derived.toString('hex') === stored;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as LoginBody;
  const email = (body.email ?? '').trim().toLowerCase();
  const password = body.password ?? '';
  if (!email || !password) {
    console.error('LOGIN_ERROR', { step: 'input', email, reason: 'missing_credentials', hashType: null, err: '' });
    return NextResponse.json({ ok: false, error: 'Nieprawidłowy email lub hasło' }, { status: 401 });
  }

  if (!DB_URL && !process.env.NEON_DATABASE_URL && !process.env.POSTGRES_URL_NON_POOLING) {
    // Fallback demo mode if DB not configured
    const nextDemo = isAdminEmail(email) ? '/admin' : '/konto';
    const resDemo = NextResponse.json({ ok: true, next: nextDemo });
    resDemo.cookies.set('session', JSON.stringify({ email }), {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    console.log('LOGIN_OK', { email, hashType: 'demo' });
    return resDemo;
  }

  const { Client } = await import('pg');
  const connectionString = DB_URL || process.env.NEON_DATABASE_URL || process.env.POSTGRES_URL_NON_POOLING;
  const client = new Client({ connectionString });
  try {
    await client.connect();
  } catch (err) {
    console.error('LOGIN_ERROR', { step: 'db_connect', email, reason: 'db_connect_failed', hashType: null, err: String(err) });
    return NextResponse.json({ ok: false, error: 'Błąd logowania' }, { status: 401 });
  }
  try {
    await client.query(`CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT,
      surname TEXT,
      phone TEXT,
      country TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );`);
    const result = await client.query('SELECT id, email, password_hash FROM users WHERE email = $1 LIMIT 1', [email]);
    const user = result.rows[0] as { id: string; email: string; password_hash: string } | undefined;
    if (!user) {
      console.error('LOGIN_ERROR', { step: 'lookup', email, reason: 'user_not_found', hashType: null, err: '' });
      return NextResponse.json({ ok: false, error: 'Nieprawidłowy email lub hasło' }, { status: 401 });
    }
    const hash = user.password_hash;
    const hashType = isBcrypt(hash) ? 'bcrypt' : isScrypt(hash) ? 'scrypt' : 'unknown';
    if (hashType === 'unknown') {
      console.error('LOGIN_ERROR', { step: 'verify', email, reason: 'unknown_hash_type', hashType, err: '' });
      return NextResponse.json({ ok: false, error: 'Nieprawidłowy email lub hasło' }, { status: 401 });
    }
    let ok = false;
    try {
      if (hashType === 'bcrypt') {
        ok = await bcrypt.compare(password, hash);
      } else {
        ok = await verifyWithScrypt(password, hash);
      }
    } catch (err) {
      console.error('LOGIN_ERROR', { step: 'verify', email, reason: 'exception', hashType, err: String(err) });
      ok = false;
    }
    if (!ok) {
      console.error('LOGIN_ERROR', { step: 'verify', email, reason: 'mismatch', hashType, err: '' });
      return NextResponse.json({ ok: false, error: 'Nieprawidłowy email lub hasło' }, { status: 401 });
    }
    const next = isAdminEmail(email) ? '/admin' : '/konto';
    const res = NextResponse.json({ ok: true, next });
    res.cookies.set('session', JSON.stringify({ email }), {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    console.log('LOGIN_OK', { email, hashType });
    return res;
  } catch (err) {
    console.error('LOGIN_ERROR', { step: 'unknown', email, reason: 'exception', hashType: null, err: String(err) });
    return NextResponse.json({ ok: false, error: 'Błąd logowania' }, { status: 401 });
  } finally {
    try { await client.end(); } catch { }
  }
}

// LOGIN HOTFIX: admin-only diagnostics endpoint
export async function GET(req: Request) {
  try {
    const cookieStore = await cookies();
    const sessionRaw = cookieStore.get('session')?.value ?? '';
    const adminEmail = getSessionEmailFromCookie(sessionRaw);
    if (!isAdminEmail(adminEmail)) {
      return NextResponse.json({ ok: false }, { status: 401 });
    }
    const url = new URL(req.url);
    const email = (url.searchParams.get('email') ?? '').trim().toLowerCase();
    if (!email) return NextResponse.json({ ok: false }, { status: 400 });

    if (!DB_URL && !process.env.NEON_DATABASE_URL && !process.env.POSTGRES_URL_NON_POOLING) {
      // No DB configured — cannot check
      return NextResponse.json({ ok: true, exists: false, hashType: 'unknown' });
    }

    const { Client } = await import('pg');
    const connectionString = DB_URL || process.env.NEON_DATABASE_URL || process.env.POSTGRES_URL_NON_POOLING;
    const client = new Client({ connectionString });
    await client.connect();
    try {
      const result = await client.query('SELECT email, password_hash, created_at FROM users WHERE email = $1 LIMIT 1', [email]);
      const row = result.rows[0] as { email: string; password_hash: string; created_at: Date } | undefined;
      if (!row) return NextResponse.json({ ok: true, exists: false });
      const hash = row.password_hash;
      const hashType = isBcrypt(hash) ? 'bcrypt' : isScrypt(hash) ? 'scrypt' : 'unknown';
      return NextResponse.json({ ok: true, exists: true, hashType, createdAt: (row.created_at as any)?.toISOString?.() ?? String(row.created_at) });
    } finally {
      try { await client.end(); } catch { }
    }
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

