import { NextRequest, NextResponse } from 'next/server';
import { getModules } from '@/lib/api';

export function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const lang = searchParams.get('lang') ?? 'EN';
  const modules = getModules(lang);
  return NextResponse.json(modules);
}


