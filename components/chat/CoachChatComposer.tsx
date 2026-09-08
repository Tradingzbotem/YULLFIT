'use client';

import { useRef, useState, useTransition, type ReactNode } from 'react';
import { FileText, Plus, Send, X } from 'lucide-react';
import { getChatAttachCopy } from '@/lib/chat-attach-copy';
import { CHAT_ATTACH_MAX_BYTES, chatAttachmentKind } from '@/lib/chat-attachment';
import type { LandingLang } from '@/lib/landing-locale';

const ACCEPT =
  'image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document';

export default function CoachChatComposer({
  action,
  hiddenFields,
  inputId,
  placeholder,
  sendLabel,
  lang,
}: {
  action: (formData: FormData) => void | Promise<void>;
  hiddenFields?: ReactNode;
  inputId: string;
  placeholder: string;
  sendLabel: string;
  lang: LandingLang;
}) {
  const copy = getChatAttachCopy(lang);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [pending, startTransition] = useTransition();

  function clearFile() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  function onPick(event: React.ChangeEvent<HTMLInputElement>) {
    const next = event.target.files?.[0];
    event.target.value = '';
    if (!next) return;

    if (!chatAttachmentKind(next.type, next.name)) {
      setError(copy.errorType);
      return;
    }
    if (next.size > CHAT_ATTACH_MAX_BYTES) {
      setError(copy.errorSize);
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(next);
    setPreviewUrl(next.type.startsWith('image/') ? URL.createObjectURL(next) : null);
    setError(null);
  }

  async function handleAction(formData: FormData) {
    const text = String(formData.get('text') ?? '').trim();
    if (!text && !file) {
      setError(copy.empty);
      return;
    }

    if (file) {
      setUploading(true);
      try {
        const body = new FormData();
        body.set('file', file);
        const clientEmail = String(formData.get('clientEmail') ?? '').trim();
        if (clientEmail) body.set('clientEmail', clientEmail);

        const res = await fetch('/api/chat/attachment', { method: 'POST', body });
        const data = (await res.json().catch(() => ({}))) as {
          url?: string;
          name?: string;
          mime?: string;
          kind?: string;
          error?: string;
        };
        if (!res.ok || !data.url || !data.name || !data.mime || !data.kind) {
          throw new Error(data.error ?? 'upload_failed');
        }
        formData.set('attachmentUrl', data.url);
        formData.set('attachmentName', data.name);
        formData.set('attachmentMime', data.mime);
        formData.set('attachmentKind', data.kind);
      } catch {
        setError(copy.errorUpload);
        return;
      } finally {
        setUploading(false);
      }
    }

    startTransition(async () => {
      await action(formData);
      clearFile();
      setError(null);
      formRef.current?.reset();
    });
  }

  const busy = pending || uploading;

  return (
    <div className="coach-chat-composer-wrap">
      {file ? (
        <div className="coach-chat-attach-chip">
          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={previewUrl} alt="" className="coach-chat-attach-chip__thumb" />
          ) : (
            <span className="coach-chat-attach-chip__icon">
              <FileText size={16} strokeWidth={2} aria-hidden />
            </span>
          )}
          <span className="coach-chat-attach-chip__name">{file.name}</span>
          <button
            type="button"
            className="coach-chat-attach-chip__remove"
            onClick={clearFile}
            disabled={busy}
            aria-label={copy.remove}
          >
            <X size={14} strokeWidth={2.4} />
          </button>
        </div>
      ) : null}

      {error ? <p className="coach-chat-attach-error">{error}</p> : null}

      <form ref={formRef} action={handleAction} className="coach-chat-composer">
        {hiddenFields}
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPT}
          className="sr-only"
          tabIndex={-1}
          onChange={onPick}
        />
        <button
          type="button"
          className="coach-chat-plus"
          aria-label={copy.add}
          title={copy.add}
          disabled={busy}
          onClick={() => fileInputRef.current?.click()}
        >
          <Plus size={18} strokeWidth={2.2} />
        </button>
        <label htmlFor={inputId} className="sr-only">
          {placeholder}
        </label>
        <textarea
          id={inputId}
          name="text"
          rows={1}
          placeholder={placeholder}
          className="coach-chat-input"
          disabled={busy}
        />
        <button type="submit" className="coach-chat-send" aria-label={sendLabel} disabled={busy}>
          <Send size={16} strokeWidth={2.2} />
        </button>
      </form>
    </div>
  );
}
