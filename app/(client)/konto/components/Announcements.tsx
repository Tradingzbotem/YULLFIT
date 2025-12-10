"use client";
import React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function Announcements() {
  const params = useSearchParams();
  const [forceShow, setForceShow] = React.useState(false);
  const [items, setItems] = React.useState<Array<{ id: string; type: 'message' | 'training'; date: string; summary: string }>>([]);
  const [loading, setLoading] = React.useState(true);
  React.useEffect(() => {
    setForceShow(params.get('onboarding') === '1');
  }, [params]);
  React.useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch('/api/announcements')
      .then((r) => r.json())
      .then((data) => { if (!cancelled) setItems(Array.isArray(data.items) ? data.items : []); })
      .catch(() => { if (!cancelled) setItems([]); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-white/80 backdrop-blur-md">
      {forceShow && (
        <div className="mb-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-amber-200">
          <div className="mb-1 text-sm font-semibold text-amber-300">Witaj! Uzupełnij informacje startowe</div>
          <p className="text-sm">
            Aby lepiej śledzić postępy, wypełnij formularz pomiarów: waga, obwody, wyniki siłowe i bieganie.
          </p>
          <div className="mt-2 flex gap-2">
            <Link href="/konto/pomiary" className="rounded-lg bg-amber-500 px-3 py-1.5 text-black text-sm font-semibold">Przejdź do formularza</Link>
          </div>
        </div>
      )}
      <h3 className="mb-2 text-sm font-semibold text-white">Ogłoszenia</h3>
      {loading ? (
        <div className="h-10 animate-pulse rounded-xl bg-white/10" />
      ) : items.length === 0 ? (
        <p className="text-sm text-white/60">Brak ogłoszeń</p>
      ) : (
        <ul className="space-y-2 text-sm">
          {items.map((it) => (
            <li key={it.id} className="rounded-xl border border-white/10 bg-white/5 p-3">
              {it.summary}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


