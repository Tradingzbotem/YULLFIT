'use client';

import { useState } from 'react';

export default function RecipeImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`bg-[rgba(63,66,62,0.08)] ${className}`}
        role="img"
        aria-label={alt}
      />
    );
  }

  return (
    // Local recipe photos from /public/recipes; fallback keeps card height if a file is missing.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
