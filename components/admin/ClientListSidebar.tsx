'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { AdminClientSummary } from '@/lib/admin/actions';
import { formatActivityWhen } from '@/lib/admin/activity-model';
import { ADMIN_CLIENT_CHAT_PATH, adminHref } from '@/lib/admin/paths';

export default function ClientListSidebar({
  clients,
  selected,
  month,
  basePath = '/admin/klienci',
  compact = false,
}: {
  clients: AdminClientSummary[];
  selected?: string;
  month?: string;
  basePath?: string;
  compact?: boolean;
}) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = !q
      ? clients
      : clients.filter(
          (c) =>
            c.email.toLowerCase().includes(q) ||
            (c.name?.toLowerCase().includes(q) ?? false) ||
            (c.phone?.toLowerCase().includes(q) ?? false),
        );
    return [...list].sort((a, b) => {
      if (a.hasNewMessage !== b.hasNewMessage) return a.hasNewMessage ? -1 : 1;
      return (b.lastActive ?? '').localeCompare(a.lastActive ?? '');
    });
  }, [clients, query]);

  return (
    <section className={`landing-help-card rounded-[24px] border ${compact ? 'p-4' : 'p-5'}`}>
      <h2 className="text-[0.9375rem] font-semibold text-white">Klienci</h2>
      <p className="mt-1 text-[0.8125rem] leading-relaxed text-white/70">
        Szukaj po imieniu, e-mailu albo telefonie.
      </p>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Imię, email lub telefon…"
        className="landing-form-input mt-3 min-h-12 w-full rounded-[16px] bg-[rgba(255,255,255,0.08)] px-4 py-2.5 text-base text-white placeholder:text-white/45 sm:text-[0.9375rem]"
      />
      <ul className={`mt-3 space-y-1 overflow-y-auto pr-1 ${compact ? 'max-h-[22rem]' : 'max-h-[58vh]'}`}>
        {filtered.length === 0 ? (
          <li className="text-[0.875rem] text-white/65">Brak klientek</li>
        ) : (
          filtered.map((client) => {
            const active = client.email === selected;
            const initials = (client.name?.[0] || client.email[0] || '?').toUpperCase();
            return (
              <li key={client.email}>
                <Link
                  href={adminHref(basePath, { client: client.email, month })}
                  className={`flex min-h-12 items-center gap-3 rounded-[16px] border px-3 py-2 transition-colors ${
                    active
                      ? 'border-white/24 bg-[rgba(63,66,62,0.94)]'
                      : 'border-transparent hover:border-white/12 hover:bg-white/6'
                  }`}
                >
                  <span className="landing-help-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold">
                    {initials}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="block truncate text-[0.875rem] font-medium text-white">
                        {client.name || client.email}
                      </span>
                      {client.hasNewMessage ? (
                        <span className="rounded-full bg-white/90 px-1.5 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.06em] text-[#2f312f]">
                          Nowe
                        </span>
                      ) : null}
                    </span>
                    {client.name ? (
                      <span className="block truncate text-[0.75rem] text-white/65">{client.email}</span>
                    ) : null}
                    {client.phone ? (
                      <span className="block truncate text-[0.75rem] text-white/70">{client.phone}</span>
                    ) : null}
                    {basePath === ADMIN_CLIENT_CHAT_PATH && client.lastMessage ? (
                      <span className="mt-0.5 block truncate text-[0.75rem] text-white/60">{client.lastMessage}</span>
                    ) : null}
                    {basePath === ADMIN_CLIENT_CHAT_PATH && client.lastMessageAt ? (
                      <span className="block text-[0.6875rem] text-white/50">{formatActivityWhen(client.lastMessageAt)}</span>
                    ) : null}
                  </span>
                </Link>
              </li>
            );
          })
        )}
      </ul>
    </section>
  );
}
