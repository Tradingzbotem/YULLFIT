'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

export default function DateFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams();
  const [from, setFrom] = useState<string>(search.get('from') ?? '');
  const [to, setTo] = useState<string>(search.get('to') ?? '');

  useEffect(() => {
    setFrom(search.get('from') ?? '');
    setTo(search.get('to') ?? '');
  }, [search]);

  const apply = useCallback(() => {
    const params = new URLSearchParams(search.toString());
    if (from) params.set('from', from); else params.delete('from');
    if (to) params.set('to', to); else params.delete('to');
    router.push(`${pathname}?${params.toString()}`);
  }, [from, to, search, router, pathname]);

  return (
    <div className="flex items-end gap-2">
      <div>
        <label className="block text-xs text-white/60 mb-1">Od</label>
        <input value={from} onChange={(e) => setFrom(e.target.value)} type="date" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
      </div>
      <div>
        <label className="block text-xs text-white/60 mb-1">Do</label>
        <input value={to} onChange={(e) => setTo(e.target.value)} type="date" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
      </div>
      <button onClick={apply} className="h-[42px] rounded-xl bg-white/10 px-3 text-sm text-white/80 hover:bg-white/15">Zastosuj</button>
    </div>
  );
}


