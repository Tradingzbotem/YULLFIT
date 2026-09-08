import type { ChatAttachment } from '@/lib/schemas/konto';

export const CHAT_ATTACH_MAX_BYTES = 5 * 1024 * 1024;

const IMAGE_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const DOC_MIMES = new Set([
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

export function chatAttachmentKind(mime: string, name: string): ChatAttachment['kind'] | null {
  if (IMAGE_MIMES.has(mime)) return 'image';
  if (DOC_MIMES.has(mime)) return 'document';

  const ext = name.toLowerCase().split('.').pop();
  if (ext === 'jpg' || ext === 'jpeg' || ext === 'png' || ext === 'webp') return 'image';
  if (ext === 'doc' || ext === 'docx') return 'document';
  return null;
}

export function chatAttachmentExtension(file: { name: string; type: string }, kind: ChatAttachment['kind']): string {
  const fromName = file.name.toLowerCase().match(/\.[a-z0-9]+$/)?.[0] ?? '';
  if (kind === 'image') {
    if (fromName === '.png' || fromName === '.webp' || fromName === '.jpg') return fromName;
    if (fromName === '.jpeg') return '.jpg';
    if (file.type === 'image/png') return '.png';
    if (file.type === 'image/webp') return '.webp';
    return '.jpg';
  }
  if (fromName === '.doc' || fromName === '.docx') return fromName;
  if (file.type === 'application/msword') return '.doc';
  return '.docx';
}

export function sanitizeChatFilename(name: string): string {
  const trimmed = name.trim() || 'plik';
  const cleaned = trimmed.replace(/[^\w.\p{L}\p{N}-]+/gu, '_').replace(/_+/g, '_').slice(0, 80);
  return cleaned.replace(/^\.+/, '') || 'plik';
}

export function isSafeChatAttachmentUrl(url: string, ownerId: string): boolean {
  if (!url.startsWith('/uploads/')) return false;
  if (url.includes('..') || url.includes('\\')) return false;
  return url.startsWith(`/uploads/${encodeURIComponent(ownerId)}/chat/`);
}

export function readChatAttachmentFromForm(form: FormData, ownerId: string): ChatAttachment | undefined {
  const url = String(form.get('attachmentUrl') ?? '').trim();
  const name = String(form.get('attachmentName') ?? '').trim();
  const mime = String(form.get('attachmentMime') ?? '').trim();
  const kindRaw = String(form.get('attachmentKind') ?? '').trim();
  if (!url || !name || !mime) return undefined;

  const kind =
    kindRaw === 'image' || kindRaw === 'document' ? kindRaw : chatAttachmentKind(mime, name);
  if (!kind) return undefined;
  if (!isSafeChatAttachmentUrl(url, ownerId)) return undefined;

  return { url, name: sanitizeChatFilename(name), mime, kind };
}

export function chatMessagePreview(payload: {
  text?: string;
  attachment?: { kind?: string; name?: string } | null;
}): string {
  const text = payload.text?.replace(/\s+/g, ' ').trim() ?? '';
  if (text) return text;
  if (payload.attachment?.kind === 'image') return payload.attachment.name || 'Zdjęcie';
  if (payload.attachment) return payload.attachment.name || 'Plik';
  return '';
}

export function chatAttachmentTelegramNote(attachment: ChatAttachment): string {
  return attachment.kind === 'image' ? `[zdjęcie: ${attachment.name}]` : `[plik: ${attachment.name}]`;
}
