'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { AdminClientSummary } from '@/lib/admin/actions';
import { adminHref } from '@/lib/admin/paths';
import AdminDeleteClientButton from '@/components/admin/AdminDeleteClientButton';

export default function AdminClientSelect({
  clients,
  selected,
  basePath,
  month,
}: {
  clients: AdminClientSummary[];
  selected?: string;
  basePath: string;
  month?: string;
}) {
  const router = useRouter();
  const current = clients.find((c) => c.email === selected);

  return (
    <div className="landing-help-card flex flex-col gap-3 rounded-[24px] border p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-white/65">
          Wybrana klientka
        </p>
        <p className="mt-1 truncate text-[0.9375rem] font-semibold text-white">
          {current ? current.name || current.email : 'Nie wybrano'}
        </p>
        {current?.name ? (
          <p className="truncate text-[0.75rem] text-white/65">{current.email}</p>
        ) : null}
        {current?.phone ? (
          <p className="truncate text-[0.75rem] text-white/70">{current.phone}</p>
        ) : null}
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <label className="sr-only" htmlFor="admin-client-select">
          Wybierz klientkę
        </label>
        <select
          id="admin-client-select"
          value={selected ?? ''}
          onChange={(event) =>
            router.push(adminHref(basePath, { client: event.target.value || undefined, month }))
          }
            className="landing-form-input min-h-12 w-full min-w-0 rounded-[16px] bg-[rgba(255,255,255,0.08)] px-4 py-2.5 text-base text-white [color-scheme:dark] sm:min-w-[16rem] sm:text-[0.875rem]"
        >
          <option value="">Wybierz klientkę…</option>
          {clients.map((client) => (
            <option key={client.email} value={client.email}>
              {[client.name, client.email, client.phone].filter(Boolean).join(' · ')}
            </option>
          ))}
        </select>
        <Link
          href={adminHref('/admin', { client: selected, month })}
          className="rounded-full border border-white/20 px-4 py-2.5 text-center text-[0.8125rem] font-semibold text-white/90 hover:bg-white/8"
        >
          Przegląd
        </Link>
        {current ? (
          <AdminDeleteClientButton
            clientEmail={current.email}
            clientName={current.name}
            variant="dark"
          />
        ) : null}
      </div>
    </div>
  );
}
