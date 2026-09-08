'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { LandingCopy } from '@/lib/landing-copy';
import { removePanelAvatarAction, savePanelAvatarAction } from '@/app/(site)/konto/actions';

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('read_failed'));
    reader.readAsDataURL(file);
  });
}

function todayLocal(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export default function AvatarSettingsForm({
  copy,
  photoUrl: initialPhotoUrl,
  initial,
}: {
  copy: LandingCopy['panel'];
  photoUrl: string | null;
  initial: string;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [photoUrl, setPhotoUrl] = useState(initialPhotoUrl);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const s = copy.settings;

  useEffect(() => {
    setPhotoUrl(initialPhotoUrl);
  }, [initialPhotoUrl]);

  function notifyHeader(next: string | null) {
    window.dispatchEvent(new CustomEvent('panel-user-updated', { detail: { photoUrl: next } }));
  }

  async function persist(url: string) {
    const saved = await savePanelAvatarAction(url);
    if (!saved.ok || !saved.photoUrl) {
      throw new Error(saved.error ?? 'save');
    }
    setPhotoUrl(saved.photoUrl);
    notifyHeader(saved.photoUrl);
    window.dispatchEvent(new CustomEvent('toast', { detail: { message: s.avatarSaved } }));
    router.refresh();
  }

  async function onFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError(s.avatarErrorType);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError(s.avatarErrorSize);
      return;
    }

    setUploading(true);
    setError(null);
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const res = await fetch('/api/profile/media', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: todayLocal(), dataUrl, slot: 'avatar' }),
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string };
      if (!res.ok || !data.url) {
        throw new Error('upload_failed');
      }
      await persist(data.url);
    } catch {
      setError(s.avatarErrorUpload);
    } finally {
      setUploading(false);
    }
  }

  async function onRemove() {
    setUploading(true);
    setError(null);
    try {
      const saved = await removePanelAvatarAction();
      if (!saved.ok) throw new Error(saved.error ?? 'save');
      setPhotoUrl(null);
      notifyHeader(null);
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: s.avatarRemoved } }));
      router.refresh();
    } catch {
      setError(s.avatarErrorUpload);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
          {s.avatarTitle}
        </p>
        <p className="mt-2 text-[0.8125rem] leading-relaxed text-[#5a6458]">{s.avatarHint}</p>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <span className="inline-flex h-20 w-20 shrink-0 overflow-hidden rounded-full border border-[rgba(55,58,54,0.14)] bg-[rgba(234,211,207,0.92)] text-[1.25rem] font-semibold text-[#2f312f]">
          {photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photoUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="flex h-full w-full items-center justify-center">{initial}</span>
          )}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="landing-btn-ghost inline-flex items-center justify-center rounded-full border px-4 py-2 text-[0.8125rem] font-semibold text-[#2f312f] disabled:opacity-60"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            aria-label={photoUrl ? s.avatarChange : s.avatarChoose}
          >
            {uploading ? s.avatarUploading : photoUrl ? s.avatarChange : s.avatarChoose}
          </button>
          {photoUrl ? (
            <button
              type="button"
              className="landing-btn-ghost inline-flex items-center justify-center rounded-full border px-4 py-2 text-[0.8125rem] font-semibold text-[#2f312f] disabled:opacity-60"
              disabled={uploading}
              onClick={onRemove}
            >
              {s.avatarRemove}
            </button>
          ) : null}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/jpg"
          className="sr-only"
          disabled={uploading}
          onChange={onFileChange}
        />
      </div>
      {error ? (
        <p className="rounded-[16px] border border-[#8b3a3a]/30 bg-[#8b3a3a]/10 px-4 py-3 text-[0.875rem] text-[#8b3a3a]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
