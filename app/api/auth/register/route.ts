import { NextResponse } from 'next/server';
import { isAdminEmail } from '@/lib/yullfit/utils';
import { prisma } from '@/lib/prisma';
import { DB_URL } from '@/lib/env';
// PROD FIX: używamy bcryptjs (działa na Vercel)
import bcrypt from 'bcryptjs';

export const runtime = 'nodejs';
// PROD FIX: wymuś Node runtime dla Prisma/bcrypt
export const dynamic = 'force-dynamic';
// PROD FIX: disable ISR for API route
export const revalidate = 0;

type RegisterBody = {
  email?: string;
  password?: string;
  name?: string;
  surname?: string;
  phone?: string;
  country?: string;
};

// PROD FIX: używamy bcryptjs (działa na Vercel)
async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

async function ensureUsersTable(client: { query: (text: string, params?: unknown[]) => Promise<unknown> }) {
  const sql = `
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT,
      surname TEXT,
      phone TEXT,
      country TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );`;
  await client.query(sql);
}

async function insertUser(body: Required<Pick<RegisterBody, 'email' | 'password'>> & Omit<RegisterBody, 'email' | 'password'>) {
  if (!process.env.POSTGRES_PRISMA_URL) return null;
  const { Client } = await import('pg');
  const client = new Client({ connectionString: process.env.POSTGRES_PRISMA_URL });
  await client.connect();
  try {
    await ensureUsersTable(client);
    const { randomUUID } = await import('crypto');
    const id = typeof randomUUID === 'function' ? randomUUID() : `user_${Math.random().toString(36).slice(2)}_${Date.now()}`;
    const password_hash = await hashPassword(body.password);
    const insert = `INSERT INTO users (id, email, password_hash, name, surname, phone, country)
                    VALUES ($1, $2, $3, $4, $5, $6, $7)
                    RETURNING id, email`;
    const params = [id, body.email, password_hash, body.name ?? null, body.surname ?? null, body.phone ?? null, body.country ?? null];
    await client.query(insert, params);
    return { id, email: body.email } as const;
  } catch (err) {
    // Unique violation code in Postgres is 23505
    const msg = String((err as Error)?.message ?? err);
    if (msg.includes('23505') || msg.toLowerCase().includes('unique')) {
      throw new Response(JSON.stringify({ ok: false, error: 'Email już istnieje' }), { status: 409 });
    }
    throw err;
  } finally {
    // Always close to avoid leaking connections in serverless
    try { await client.end(); } catch { }
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => ({}))) as RegisterBody;
    const email = (body.email ?? '').trim().toLowerCase();
    const password = body.password ?? '';
    const name = (body.name ?? '').trim();
    const surname = (body.surname ?? '').trim();
    const phone = (body.phone ?? '').trim();
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      console.error('REGISTER_ERROR', { step: 'input', email, reason: 'invalid_email', err: '' });
      return NextResponse.json({ ok: false, error: 'Nieprawidłowy email' }, { status: 400 });
    }
    if (!password || password.length < 8) {
      console.error('REGISTER_ERROR', { step: 'input', email, reason: 'weak_password', err: '' });
      return NextResponse.json({ ok: false, error: 'Hasło musi mieć min. 8 znaków' }, { status: 400 });
    }
    if (!name) {
      console.error('REGISTER_ERROR', { step: 'input', email, reason: 'missing_name', err: '' });
      return NextResponse.json({ ok: false, error: 'Imię jest wymagane' }, { status: 400 });
    }
    if (!surname) {
      console.error('REGISTER_ERROR', { step: 'input', email, reason: 'missing_surname', err: '' });
      return NextResponse.json({ ok: false, error: 'Nazwisko jest wymagane' }, { status: 400 });
    }
    if (!phone) {
      console.error('REGISTER_ERROR', { step: 'input', email, reason: 'missing_phone', err: '' });
      return NextResponse.json({ ok: false, error: 'Numer telefonu jest wymagany' }, { status: 400 });
    }
    if (!/^[0-9 +()\-]{6,}$/.test(phone)) {
      console.error('REGISTER_ERROR', { step: 'input', email, reason: 'invalid_phone', err: '' });
      return NextResponse.json({ ok: false, error: 'Nieprawidłowy numer telefonu' }, { status: 400 });
    }

    // Jeśli brak konfiguracji DB — tryb demo jak w loginie
    if (!DB_URL && !process.env.NEON_DATABASE_URL && !process.env.POSTGRES_URL_NON_POOLING && !process.env.POSTGRES_URL) {
      const nextDemo = isAdminEmail(email) ? '/admin' : '/konto?onboarding=1';
      const resDemo = NextResponse.json({ ok: true, next: nextDemo });
      resDemo.cookies.set('session', JSON.stringify({ email }), {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });
      console.log('REGISTER_OK', { email, mode: 'demo' });
      return resDemo;
    }

    // Zapis użytkownika do DB (Prisma -> tabela users)
    try {
      const { randomUUID } = await import('crypto');
      const id = typeof randomUUID === 'function' ? randomUUID() : `user_${Math.random().toString(36).slice(2)}_${Date.now()}`;
      const passwordHash = await hashPassword(password);
      await prisma.user.create({
        data: {
          id,
          email,
          passwordHash,
          name: name || null,
          surname: surname || null,
          phone: phone || null,
          country: (body.country ?? null) || null,
        },
      });
    } catch (e: any) {
      if (e?.code === 'P2002') {
        return NextResponse.json({ ok: false, error: 'Email już istnieje' }, { status: 409 });
      }
      const message = String(e?.message || e || '');
      const msgLower = message.toLowerCase();
      const unreachable = msgLower.includes("can't reach database server") || msgLower.includes('connect') || e?.code === 'P1001';
      console.error('REGISTER_ERROR', { step: 'db', email, reason: unreachable ? 'db_unreachable' : 'db_error', err: message });
      if (unreachable) {
        // LOGIN HOTFIX: fallback to demo session if DB is unreachable
        const nextDemo = isAdminEmail(email) ? '/admin' : '/konto?onboarding=1';
        const resDemo = NextResponse.json({ ok: true, next: nextDemo });
        resDemo.cookies.set('session', JSON.stringify({ email }), {
          httpOnly: true,
          sameSite: 'lax',
          path: '/',
          maxAge: 60 * 60 * 24 * 7,
        });
        console.log('REGISTER_OK', { email, mode: 'demo_db_unreachable' });
        return resDemo;
      }
      return NextResponse.json({ ok: false, error: 'REGISTER_500' }, { status: 500 });
    }

    const next = isAdminEmail(email) ? '/admin' : '/konto?onboarding=1';
    const res = NextResponse.json({ ok: true, next });
    res.cookies.set('session', JSON.stringify({ email }), {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    console.log('REGISTER_OK', { email });
    return res;
  } catch (e: any) {
    console.error('REGISTER_ERROR', { step: 'unknown', email: undefined, reason: 'exception', err: String(e?.message || e) });
    return NextResponse.json({ ok: false, error: 'REGISTER_500' }, { status: 500 });
  }
}


