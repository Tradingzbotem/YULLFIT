'use client';

import Image from 'next/image';

export default function ImgOrPlaceholder({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl ring-1 ring-white/10 bg-white/5">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover scale-90"
        sizes="(max-width: 768px) 100vw, 50vw"
        onError={(e) => {
          const el = (e.target as HTMLImageElement).closest('div');
          if (el) el.classList.add('bg-[linear-gradient(135deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))]');
        }}
      />
    </div>
  );
}


