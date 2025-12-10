import { NextResponse } from 'next/server';
import { profileSchema, getSessionEmailFromCookie } from '@/lib/yullfit/utils';
import type { ApiOk, ApiProfileResponse, Profile } from '@/lib/yullfit/types';
import { listEntries, saveEntry } from '@/lib/db';
import { cookies } from 'next/headers';

function getUserIdCookie(): string {
  // Fallback to demo for non-auth flows
  return getSessionEmailFromCookie((global as unknown as { __cookies?: { session?: string } }).__cookies?.session ?? '') ?? 'demo';
}

function createFallbackProfile(): Profile {
  const now = new Date().toISOString();
  return {
    id: 'profile_init',
    lang: 'pl',
    name: 'YullFit User',
    email: 'user@example.com',
    goals: { current: {}, target: {}, macroTargets: { kcal: 2000, protein: 140, carbs: 200, fat: 70 }, waterTarget: { ml: 2200 } },
    history: {},
    createdAt: now,
    updatedAt: now,
  } as Profile;
}

export async function GET() {
  const cookieStore = await cookies();
  const userId = getSessionEmailFromCookie(cookieStore.get('session')?.value ?? '') ?? 'demo';
  const rows = await listEntries<Profile>(userId, 'profile', { order: 'desc', limit: 1 });
  let profile: Profile | null = rows[0]?.payload ?? null;
  if (!profile) {
    profile = createFallbackProfile();
    // zapisz fallback jako pierwszy profil (z datą dzisiejszą)
    await saveEntry(userId, 'profile', { ...profile, date: new Date().toISOString().slice(0, 10) } as unknown as Profile);
  }
  const payload: ApiProfileResponse = { profile };
  return NextResponse.json(payload);
}

export async function PUT(req: Request) {
  const body = await req.json();
  const parsed = profileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid profile' }, { status: 400 });
  }
  const data = parsed.data as Profile;
  const cookieStore = await cookies();
  const userId = getSessionEmailFromCookie(cookieStore.get('session')?.value ?? '') ?? 'demo';
  await saveEntry(userId, 'profile', { ...data, date: new Date().toISOString().slice(0, 10) } as unknown as Profile);
  const payload: ApiOk = { ok: true };
  return NextResponse.json(payload);
}


