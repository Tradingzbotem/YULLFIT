'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

export default function ClientSearch({ clients, selected }: { clients: string[]; selected?: string }) {
  const [q, setQ] = useState('');
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return clients;
    return clients.filter((c) => c.toLowerCase().includes(s));
  }, [q, clients]);
  return (
    <div>
      <input
        placeholder="Szukaj e‑maila klienta"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className="mb-2 w-full rounded-xl border border-white/10 bg-white/10 p-2 text-sm text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
      />
      <ul className="text-sm text-white/80 max-h-[56vh] overflow-auto pr-1">
        {filtered.map((c) => {
          const active = c === selected;
          return (
            <li key={c}>
              <Link
                href={`/admin?client=${encodeURIComponent(c)}`}
                className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 ${active ? 'bg-white/10 text-white' : 'hover:bg-white/5 text-white/80'}`}
              >
                <span className="truncate">{c}</span>
              </Link>
            </li>
          );
        })}
        {filtered.length === 0 && (
          <li className="px-2 py-1 text-white/50">Brak wyników</li>
        )}
      </ul>
    </div>
  );
}


