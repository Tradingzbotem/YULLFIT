import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';
import { parseLandingLang } from '@/lib/landing-locale';
import { searchOpenFoodFacts } from '@/lib/foods/open-food-facts';

export async function GET(req: Request) {
  const cookie = await cookies();
  const session = getSessionEmailFromCookie(cookie.get('session')?.value ?? '');
  if (!session) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const q = (searchParams.get('q') ?? '').trim();
  const lang = parseLandingLang(searchParams.get('lang'));
  if (q.length < 2) {
    return NextResponse.json({ products: [] });
  }

  try {
    const products = await searchOpenFoodFacts(q, 12, lang);
    return NextResponse.json(
      { products },
      { headers: { 'Cache-Control': 'private, max-age=300' } },
    );
  } catch {
    return NextResponse.json({ products: [] });
  }
}
