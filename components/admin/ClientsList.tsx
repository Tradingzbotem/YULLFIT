// ADMIN CLIENTS LIST: searchable, sortable, paginated clients panel
'use client';
import React from 'react';

type ClientRow = {
  id: string;
  email: string;
  name?: string | null;
  registeredAt: string;
  lastActive?: string | null;
  lastMeasurementDate?: string | null;
  unreadMessages?: number;
};

type ApiResponse = {
  ok: boolean;
  page: number;
  limit: number;
  total: number;
  items: ClientRow[];
};

function useDebounced<T>(value: T, delay = 350) {
  const [v, setV] = React.useState(value);
  React.useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

export default function ClientsList({ selected }: { selected?: string }) {
  const [query, setQuery] = React.useState('');
  const [sort, setSort] = React.useState<'registeredAt' | 'lastActive' | 'email'>('registeredAt');
  const [order, setOrder] = React.useState<'asc' | 'desc'>('desc');
  const [page, setPage] = React.useState(1);
  const [data, setData] = React.useState<ApiResponse | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const dq = useDebounced(query, 350);

  const load = React.useCallback(() => {
    setError(null);
    const params = new URLSearchParams({ page: String(page), limit: '20', sort, order });
    if (dq) params.set('query', dq);
    fetch(`/api/admin/clients?${params.toString()}`, { cache: 'no-store' })
      .then((r) => r.json())
      .then((j: ApiResponse) => { if (j?.ok) setData(j); else setError('Błąd pobierania'); })
      .catch(() => setError('Błąd pobierania'));
  }, [dq, page, sort, order]);

  React.useEffect(() => { setPage(1); }, [dq, sort, order]);
  React.useEffect(() => { load(); }, [load, page]);

  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.limit)) : 1;

  return (
    <aside className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Szukaj email lub imię"
          className="w-full rounded-xl border border-white/10 bg-white/10 p-2 text-sm text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
        />
      </div>
      <div className="mb-3 flex items-center justify-between gap-2">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as any)}
          className="grow rounded-xl border border-white/10 bg-white/10 p-2 text-sm text-white"
        >
          <option value="registeredAt">Najnowsi</option>
          <option value="lastActive">Najaktywniejsi</option>
          <option value="email">Email A→Z</option>
        </select>
        <button
          type="button"
          onClick={() => setOrder((o) => (o === 'asc' ? 'desc' : 'asc'))}
          className="shrink-0 rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm text-white/80 hover:bg-white/15"
        >{order === 'asc' ? '↑' : '↓'}</button>
      </div>
      {error && (
        <div className="mb-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-2 text-sm text-rose-200">
          Błąd pobierania. <button className="underline" onClick={load}>Spróbuj ponownie</button>
        </div>
      )}
      <ul className="space-y-1">
        {data?.items?.length ? data.items.map((c) => {
          const active = c.email === selected;
          const initials = (c.name?.[0] || c.email?.[0] || '?').toUpperCase();
          const reg = c.registeredAt?.slice(0, 10);
          const last = c.lastActive?.slice(0, 10) ?? '—';
          const lastM = c.lastMeasurementDate?.slice(0, 10) ?? '—';
          return (
            <li key={c.id}>
              <a
                href={`/admin?client=${encodeURIComponent(c.email)}`}
                className={`flex items-center gap-3 rounded-2xl px-3 py-2 hover:bg-purple-900/40 ${active ? 'ring-2 ring-purple-400 bg-white/5' : ''}`}
              >
                <div className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white text-sm font-bold">{initials}</div>
                <div className="min-w-0 grow">
                  <div className="truncate text-sm text-white">{c.email}</div>
                  {c.name && <div className="truncate text-xs text-white/70">{c.name}</div>}
                  <div className="mt-1 grid grid-cols-3 gap-2 text-[11px] text-white/60">
                    <div>Zarej.: {reg}</div>
                    <div>Aktyw.: {last}</div>
                    <div>Pomiar: {lastM}</div>
                  </div>
                </div>
                {(c.unreadMessages ?? 0) > 0 && (
                  <div className="shrink-0 rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold text-white">{c.unreadMessages}</div>
                )}
              </a>
            </li>
          );
        }) : (
          <li className="text-sm text-white/60">Nie znaleziono klientów</li>
        )}
      </ul>
      <div className="mt-3 flex items-center justify-between text-sm text-white/70">
        <button
          type="button"
          disabled={!data || page <= 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="rounded-xl border border-white/10 bg-white/10 px-3 py-1 disabled:opacity-40"
        >Wstecz</button>
        <div>Strona {page} / {totalPages}</div>
        <button
          type="button"
          disabled={!data || page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="rounded-xl border border-white/10 bg-white/10 px-3 py-1 disabled:opacity-40"
        >Dalej</button>
      </div>
    </aside>
  );
}


