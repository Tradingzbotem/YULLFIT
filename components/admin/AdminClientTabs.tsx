'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { AdminClientSummary } from '@/lib/admin/actions';
import { adminHref } from '@/lib/admin/paths';

const TABS = [
  { href: '/admin/klienci', label: 'Profil' },
  { href: '/admin/klienci/wiadomosci', label: 'Wiadomości' },
  { href: '/admin/wymiary', label: 'Wymiary' },
  { href: '/admin/zdjecia', label: 'Zdjęcia' },
  { href: '/admin/cele', label: 'Cele' },
  { href: '/admin/kalendarz', label: 'Kalendarz' },
] as const;

export default function AdminClientTabs({
  clients,
  selected,
  month,
}: {
  clients: AdminClientSummary[];
  selected?: string;
  month?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const current = clients.find((row) => row.email === selected);

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-white/65">Klientka</p>
          <p className="mt-1 truncate text-[1.05rem] font-semibold text-white">
            {current ? current.name || current.email : 'Wybierz klientkę'}
          </p>
          {current?.phone ? <p className="truncate text-[0.75rem] text-white/70">{current.phone}</p> : null}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sr-only" htmlFor="admin-client-tab-select">
            Wybierz klientkę
          </label>
          <select
            id="admin-client-tab-select"
            value={selected ?? ''}
            onChange={(event) =>
              router.push(adminHref(pathname || '/admin/klienci', { client: event.target.value || undefined, month }))
            }
            className="landing-form-input min-h-12 w-full min-w-0 rounded-[16px] bg-[rgba(255,255,255,0.08)] px-4 py-2 text-base text-white [color-scheme:dark] sm:min-w-[16rem] sm:text-[0.875rem]"
          >
            <option value="">Wybierz klientkę…</option>
            {clients.map((client) => (
              <option key={client.email} value={client.email}>
                {client.name || client.email}
              </option>
            ))}
          </select>
          <Link
            href="/admin/klienci"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 px-4 py-2.5 text-center text-[0.8125rem] font-semibold text-white/90 hover:bg-white/8"
          >
            Wszyscy
          </Link>
        </div>
      </div>

      {selected ? (
        <nav className="landing-panel-subnav landing-panel-subnav--scroll" aria-label="Profil klientki">
          {TABS.map((tab) => {
            const active =
              tab.href === '/admin/klienci'
                ? pathname === '/admin/klienci'
                : pathname?.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={adminHref(tab.href, { client: selected, month })}
                aria-current={active ? 'page' : undefined}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      ) : null}
    </div>
  );
}
