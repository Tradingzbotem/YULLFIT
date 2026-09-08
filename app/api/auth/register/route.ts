import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { DB_URL } from '@/lib/env';
import { logRegisterActivity } from '@/lib/admin/activity';
import { isLegalAccepted, LEGAL_DOCUMENTS_VERSION } from '@/lib/legal-versions';
import { normalizePhoneInput } from '@/lib/phone';
import { hashPassword } from '@/lib/auth/password';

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
  termsAccepted?: unknown;
  privacyAcknowledged?: unknown;
};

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
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      terms_accepted_at TIMESTAMPTZ,
      terms_version TEXT,
      privacy_acknowledged_at TIMESTAMPTZ,
      privacy_version TEXT
    );`;
  await client.query(sql);
}

async function ensureLegalAcceptanceColumns() {
  await prisma.$executeRawUnsafe('ALTER TABLE users ADD COLUMN IF NOT EXISTS terms_accepted_at TIMESTAMPTZ');
  await prisma.$executeRawUnsafe('ALTER TABLE users ADD COLUMN IF NOT EXISTS terms_version TEXT');
  await prisma.$executeRawUnsafe('ALTER TABLE users ADD COLUMN IF NOT EXISTS privacy_acknowledged_at TIMESTAMPTZ');
  await prisma.$executeRawUnsafe('ALTER TABLE users ADD COLUMN IF NOT EXISTS privacy_version TEXT');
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
    const phoneRaw = (body.phone ?? '').trim();
    const phone = normalizePhoneInput(phoneRaw);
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
    if (!phoneRaw) {
      console.error('REGISTER_ERROR', { step: 'input', email, reason: 'missing_phone', err: '' });
      return NextResponse.json({ ok: false, error: 'PHONE_REQUIRED' }, { status: 400 });
    }
    if (!phone) {
      console.error('REGISTER_ERROR', { step: 'input', email, reason: 'invalid_phone', err: '' });
      return NextResponse.json({ ok: false, error: 'PHONE_INVALID' }, { status: 400 });
    }

    const termsAccepted = isLegalAccepted(body.termsAccepted);
    const privacyAcknowledged = isLegalAccepted(body.privacyAcknowledged);
    if (!termsAccepted && !privacyAcknowledged) {
      console.error('REGISTER_ERROR', { step: 'input', email, reason: 'legal_required', err: '' });
      return NextResponse.json({ ok: false, error: 'LEGAL_REQUIRED' }, { status: 400 });
    }
    if (!termsAccepted) {
      console.error('REGISTER_ERROR', { step: 'input', email, reason: 'terms_required', err: '' });
      return NextResponse.json({ ok: false, error: 'TERMS_REQUIRED' }, { status: 400 });
    }
    if (!privacyAcknowledged) {
      console.error('REGISTER_ERROR', { step: 'input', email, reason: 'privacy_required', err: '' });
      return NextResponse.json({ ok: false, error: 'PRIVACY_REQUIRED' }, { status: 400 });
    }

    const acceptedAt = new Date();
    const legalAcceptance = {
      termsAcceptedAt: acceptedAt,
      termsVersion: LEGAL_DOCUMENTS_VERSION,
      privacyAcknowledgedAt: acceptedAt,
      privacyVersion: LEGAL_DOCUMENTS_VERSION,
    };

    // Jeśli brak konfiguracji DB — tryb demo jak w loginie
    if (!DB_URL && !process.env.NEON_DATABASE_URL && !process.env.POSTGRES_URL_NON_POOLING && !process.env.POSTGRES_URL) {
      const nextDemo = '/konto';
      const resDemo = NextResponse.json({ ok: true, next: nextDemo });
      resDemo.cookies.set('session', JSON.stringify({ email }), {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });
      console.log('REGISTER_OK', { email, mode: 'demo' });
      try {
        await logRegisterActivity({ email, name: [name, surname].filter(Boolean).join(' '), phone });
      } catch (err) {
        console.error('[register] activity log failed', err);
      }
      return resDemo;
    }

    // Zapis użytkownika do DB (Prisma -> tabela users)
    try {
      const { randomUUID } = await import('crypto');
      const id = typeof randomUUID === 'function' ? randomUUID() : `user_${Math.random().toString(36).slice(2)}_${Date.now()}`;
      const passwordHash = await hashPassword(password);
      try {
        await ensureLegalAcceptanceColumns();
      } catch (err) {
        console.error('[register] ensure legal columns failed', err);
      }
      await prisma.user.create({
        data: {
          id,
          email,
          passwordHash,
          name: name || null,
          surname: surname || null,
          phone: phone || null,
          country: (body.country ?? null) || null,
          ...legalAcceptance,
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
        const nextDemo = '/konto';
        const resDemo = NextResponse.json({ ok: true, next: nextDemo });
        resDemo.cookies.set('session', JSON.stringify({ email }), {
          httpOnly: true,
          sameSite: 'lax',
          path: '/',
          maxAge: 60 * 60 * 24 * 7,
        });
        console.log('REGISTER_OK', { email, mode: 'demo_db_unreachable' });
        try {
          await logRegisterActivity({ email, name: [name, surname].filter(Boolean).join(' '), phone });
        } catch (err) {
          console.error('[register] activity log failed', err);
        }
        return resDemo;
      }
      return NextResponse.json({ ok: false, error: 'REGISTER_500' }, { status: 500 });
    }

    const next = '/konto';
    const res = NextResponse.json({ ok: true, next });
    res.cookies.set('session', JSON.stringify({ email }), {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    console.log('REGISTER_OK', { email });
    try {
      await logRegisterActivity({ email, name: [name, surname].filter(Boolean).join(' '), phone });
    } catch (err) {
      console.error('[register] activity log failed', err);
    }
    return res;
  } catch (e: any) {
    console.error('REGISTER_ERROR', { step: 'unknown', email: undefined, reason: 'exception', err: String(e?.message || e) });
    return NextResponse.json({ ok: false, error: 'REGISTER_500' }, { status: 500 });
  }
}


