'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { LandingCopy } from '@/lib/landing-copy';
import type { BodyCard } from '@/lib/schemas/konto';
import { PHOTO_FIELDS, photoUrlFromCard, type PhotoSlotKey } from '@/lib/panel-card';

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('read_failed'));
    reader.readAsDataURL(file);
  });
}

function PhotoSlot({
  label,
  slot,
  initialUrl,
  uploadDate,
}: {
  label: string;
  slot: PhotoSlotKey;
  initialUrl?: string;
  uploadDate: string;
}) {
  const [url, setUrl] = useState(initialUrl ?? '');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Dozwolone są tylko pliki graficzne (JPG, PNG, WebP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Plik jest za duży — maksymalnie 5 MB.');
      return;
    }

    setUploading(true);
    setError(null);
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const res = await fetch('/api/profile/media', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: uploadDate, dataUrl, slot }),
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? 'upload_failed');
      }
      setUrl(data.url);
    } catch {
      setError('Nie udało się wgrać zdjęcia. Spróbuj ponownie.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="flex flex-col gap-3 rounded-[16px] border border-[rgba(55,58,54,0.12)] bg-[rgba(235,235,232,0.55)] p-4">
      <p className="text-[0.8125rem] font-semibold text-[#2f312f]">{label}</p>

      <div className="relative aspect-[3/4] overflow-hidden rounded-[14px] border border-[rgba(55,58,54,0.14)] bg-[rgba(235,235,232,0.92)]">
        {url ? (
          <Image src={url} alt={label} fill className="object-cover" sizes="(min-width: 640px) 220px, 45vw" unoptimized />
        ) : (
          <div className="flex h-full items-center justify-center px-3 text-center text-[0.75rem] leading-relaxed text-[#5a6458]">
            Brak zdjęcia
          </div>
        )}
      </div>

      <input type="hidden" name={`photoUrls.${slot}`} value={url} />

      <label className="landing-btn-ghost inline-flex cursor-pointer items-center justify-center rounded-full border px-3 py-2 text-center text-[0.75rem] font-semibold text-[#2f312f]">
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/jpg"
          className="sr-only"
          disabled={uploading}
          onChange={onFileChange}
        />
        {uploading ? 'Wgrywanie…' : url ? 'Zmień zdjęcie' : 'Wybierz z komputera'}
      </label>

      {error ? <p className="text-[0.75rem] leading-relaxed text-[#8b3a3a]">{error}</p> : null}
    </div>
  );
}

export default function BodyCardPhotosSection({
  copy,
  card,
  uploadDate,
}: {
  copy: LandingCopy['panel'];
  card: BodyCard;
  uploadDate: string;
}) {
  return (
    <fieldset>
      <legend className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
        {copy.photosTitle}
      </legend>
      <p className="mt-2 text-[0.8125rem] leading-relaxed text-[#5a6458]">
        Dodaj zdjęcia sylwetki z komputera — przód, boki i tył. Maks. 5 MB, format JPG, PNG lub WebP.
      </p>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PHOTO_FIELDS.map((photo) => (
          <PhotoSlot
            key={`${photo.key}-${photoUrlFromCard(card.photos, photo.key) ?? 'empty'}`}
            slot={photo.key}
            label={copy[photo.copyKey]}
            initialUrl={photoUrlFromCard(card.photos, photo.key)}
            uploadDate={uploadDate}
          />
        ))}
      </div>
    </fieldset>
  );
}
