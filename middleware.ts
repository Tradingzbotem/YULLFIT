import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { isAdminEmail, getSessionEmailFromCookie } from '@/lib/yullfit/utils';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  // Protect /konto routes — require demo session cookie
  const isAuthPage = pathname.startsWith('/konto/logowanie') || pathname.startsWith('/konto/rejestracja');
  if (pathname.startsWith('/konto') && !isAuthPage) {
    const hasSession = req.cookies.get('session');
    if (!hasSession) {
      const url = req.nextUrl.clone();
      url.pathname = '/konto/logowanie';
      return NextResponse.redirect(url);
    }
  }

  // Protect /admin routes — require admin session
  if (pathname.startsWith('/admin')) {
    const val = req.cookies.get('session')?.value ?? '';
    const email = getSessionEmailFromCookie(val);
    if (!isAdminEmail(email)) {
      const url = req.nextUrl.clone();
      url.pathname = '/konto';
      return NextResponse.redirect(url);
    }
  }

  const res = NextResponse.next();

  // Basic security headers
  res.headers.set('X-Frame-Options', 'SAMEORIGIN');
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

  // Language cookie best-effort from URL or header
  const urlLang = req.nextUrl.pathname.split('/')[1];
  const acceptLang = req.headers.get('accept-language') ?? 'pl';
  const preferred = ['pl', 'en', 'ru'].includes(urlLang) ? urlLang : (acceptLang.startsWith('pl') ? 'pl' : acceptLang.startsWith('ru') ? 'ru' : 'en');
  res.cookies.set('lang', preferred, { path: '/', maxAge: 60 * 60 * 24 * 365 });

  return res;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)'],
};


