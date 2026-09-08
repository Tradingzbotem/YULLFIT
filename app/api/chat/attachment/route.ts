import { NextResponse } from 'next/server';
import fs from 'node:fs/promises';
import path from 'node:path';
import { cookies } from 'next/headers';
import { getChatPermission } from '@/lib/konto/chat-permission-store';
import {
  CHAT_ATTACH_MAX_BYTES,
  chatAttachmentExtension,
  chatAttachmentKind,
  sanitizeChatFilename,
} from '@/lib/chat-attachment';
import { getSessionEmailFromCookie, isAdminEmail } from '@/lib/yullfit/utils';

export async function POST(req: Request) {
  const cookieStore = await cookies();
  const sessionEmail = getSessionEmailFromCookie(cookieStore.get('session')?.value ?? '');
  if (!sessionEmail || sessionEmail === 'demo') {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get('file');
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: 'missing_file' }, { status: 400 });
  }

  const requestedOwner = String(form.get('clientEmail') ?? '').trim();
  const ownerId = isAdminEmail(sessionEmail) && requestedOwner ? requestedOwner : sessionEmail;

  if (!isAdminEmail(sessionEmail)) {
    if (requestedOwner && requestedOwner !== sessionEmail) {
      return NextResponse.json({ error: 'forbidden' }, { status: 403 });
    }
    if (!(await getChatPermission(sessionEmail))) {
      return NextResponse.json({ error: 'forbidden' }, { status: 403 });
    }
  }

  if (file.size > CHAT_ATTACH_MAX_BYTES) {
    return NextResponse.json({ error: 'too_large' }, { status: 413 });
  }

  const kind = chatAttachmentKind(file.type, file.name);
  if (!kind) {
    return NextResponse.json({ error: 'unsupported_type' }, { status: 415 });
  }

  const ext = chatAttachmentExtension(file, kind);
  const stem = sanitizeChatFilename(file.name.replace(/\.[^.]+$/, '') || 'plik');
  const date = new Date().toISOString().slice(0, 10);
  const ym = date.slice(0, 7);
  const filename = `${Date.now()}_${stem}${ext}`;
  const dir = path.join(process.cwd(), 'public', 'uploads', ownerId, 'chat', ym);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, filename), Buffer.from(await file.arrayBuffer()));

  const url = `/uploads/${encodeURIComponent(ownerId)}/chat/${ym}/${filename}`;
  return NextResponse.json({
    url,
    name: `${stem}${ext}`,
    mime: file.type || (kind === 'image' ? 'image/jpeg' : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'),
    kind,
  });
}
