import { NextResponse } from 'next/server';
import fs from 'node:fs/promises';
import path from 'node:path';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';

// Note: removed unused in-memory store to satisfy linter

function parseDataUrl(dataUrl: string): { mime: string; buffer: Buffer } | null {
  const match = /^data:([^;]+);base64,(.+)$/.exec(dataUrl);
  if (!match) return null;
  const mime = match[1];
  const b64 = match[2];
  const buffer = Buffer.from(b64, 'base64');
  return { mime, buffer };
}

function extFromMime(mime: string): string | null {
  if (mime === 'image/png') return '.png';
  if (mime === 'image/jpeg') return '.jpg';
  if (mime === 'image/webp') return '.webp';
  return null;
}

export async function POST(req: Request) {
  const cookieStore = await cookies();
  const userId = getSessionEmailFromCookie(cookieStore.get('session')?.value ?? '') ?? 'demo';
  const { date, dataUrl, slot } = (await req.json()) as { date?: string; dataUrl?: string; slot?: string };
  if (!date || !dataUrl || typeof dataUrl !== 'string') {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
  const parsed = parseDataUrl(dataUrl);
  if (!parsed) return NextResponse.json({ error: 'Invalid dataUrl' }, { status: 400 });
  const ext = extFromMime(parsed.mime);
  if (!ext) return NextResponse.json({ error: 'Unsupported media type' }, { status: 415 });
  if (parsed.buffer.byteLength > 5 * 1024 * 1024) {
    return NextResponse.json({ error: 'File too large' }, { status: 413 });
  }

  const ym = date.slice(0, 7); // YYYY-MM
  const dir = path.join(process.cwd(), 'public', 'uploads', userId, ym);
  await fs.mkdir(dir, { recursive: true });
  const safeSlot = typeof slot === 'string' && /^[a-z]+$/.test(slot) ? slot : 'photo';
  const filename = `${safeSlot}_${date}_${Date.now()}${ext}`;
  const filePath = path.join(dir, filename);
  await fs.writeFile(filePath, parsed.buffer);
  const url = `/uploads/${encodeURIComponent(userId)}/${ym}/${filename}`;
  return NextResponse.json({ url });
}


