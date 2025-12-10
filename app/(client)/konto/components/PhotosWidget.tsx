"use client";
import React, { useRef, useState } from 'react';
import Image from 'next/image';
import MetricCard from './MetricCard';
import { useProfileStore } from '@/lib/yullfit/store';

export default function PhotosWidget() {
  const selectedDate = useProfileStore((s) => s.selectedDate);
  const inputRef = useRef<HTMLInputElement>(null);
  const [urls, setUrls] = useState<string[]>([]);

  const onPick = () => inputRef.current?.click();
  const onChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result);
      const res = await fetch('/api/profile/media', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ date: selectedDate, dataUrl }) });
      const json = await res.json();
      if (json.url) setUrls((u) => [json.url, ...u]);
    };
    reader.readAsDataURL(file);
  };

  return (
    <MetricCard title="Zdjęcia" value={`${urls.length} zdjęć`}>
      <div className="mt-2 flex flex-wrap gap-2">
        <button onClick={onPick} className="rounded-xl bg-white/10 px-3 py-2 text-sm text-white/80 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60">Dodaj</button>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onChange} />
      </div>
      {urls.length > 0 && (
        <div className="mt-3 grid grid-cols-3 gap-2">
          {urls.map((u) => (
            <div key={u} className="relative aspect-square overflow-hidden rounded-lg border border-white/10 bg-white/5">
              <Image src={u} alt="progress" fill className="object-cover" unoptimized />
            </div>
          ))}
        </div>
      )}
    </MetricCard>
  );
}


