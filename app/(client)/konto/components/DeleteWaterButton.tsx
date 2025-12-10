'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export default function DeleteWaterButton({ id }: { id: string }) {
  const router = useRouter();
  const [pending, setPending] = React.useState(false);
  return (
    <button
      type="button"
      title="Usuń"
      aria-label="Usuń"
      onClick={async () => {
        if (pending) return;
        setPending(true);
        try {
          await fetch(`/api/water?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
        } catch { }
        setPending(false);
        router.refresh();
      }}
      className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded bg-white/10 text-white/70 hover:bg-white/15"
    >
      ×
    </button>
  );
}


