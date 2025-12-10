'use client';

import { useRouter } from 'next/navigation';

export default function AdminHeaderActions() {
  const router = useRouter();
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={async () => { await fetch('/api/auth/logout', { method: 'POST' }); router.push('/konto/logowanie'); }}
        className="inline-flex rounded-xl bg-white/10 px-3 py-2 text-sm text-white/80 hover:bg-white/15"
      >
        Wyloguj
      </button>
    </div>
  );
}



