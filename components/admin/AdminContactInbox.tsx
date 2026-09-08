'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { formatActivityWhen, type AdminInboxItem } from '@/lib/admin/activity-model';
import { adminContactHref } from '@/lib/admin/paths';

export default function AdminContactInbox({
  items,
  selectedId,
}: {
  items: AdminInboxItem[];
  selectedId?: string;
}) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = !q
      ? items
      : items.filter((item) => {
          const haystack = [
            item.actorName,
            item.actorEmail,
            item.meta?.email,
            item.meta?.phone,
            item.meta?.message,
            item.summary,
          ]
            .filter(Boolean)
            .join(' ')
            .toLowerCase();
          return haystack.includes(q);
        });
    return [...list].sort((a, b) => {
      if (a.read !== b.read) return a.read ? 1 : -1;
      return (b.createdAt || '').localeCompare(a.createdAt || '');
    });
  }, [items, query]);

  const selected =
    items.find((item) => item.sourceId === selectedId || item.id === selectedId) ?? null;

  return (
    <div className={`admin-messenger ${selected ? 'is-open' : ''}`}>
      <div className="admin-messenger__list">
        <section className="landing-help-card rounded-[24px] border p-5">
          <h2 className="text-[0.9375rem] font-semibold text-white">Kontakt ze strony</h2>
          <p className="mt-1 text-[0.8125rem] leading-relaxed text-white/70">
            Wiadomości z formularza na stronie Kontakt.
          </p>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Imię, e-mail, telefon albo treść…"
            className="landing-form-input mt-3 min-h-12 w-full rounded-[16px] bg-[rgba(255,255,255,0.08)] px-4 py-2.5 text-base text-white placeholder:text-white/45 sm:text-[0.9375rem]"
          />
          <ul className="mt-3 max-h-[58vh] space-y-1 overflow-y-auto pr-1">
            {filtered.length === 0 ? (
              <li className="text-[0.875rem] text-white/65">Brak wiadomości z kontaktu</li>
            ) : (
              filtered.map((item) => {
                const active = item.sourceId === selectedId || item.id === selectedId;
                const name = item.actorName || item.meta?.email || 'Gość ze strony';
                const initials = (name[0] || '?').toUpperCase();
                return (
                  <li key={item.id}>
                    <Link
                      href={adminContactHref(item.sourceId)}
                      className={`flex min-h-12 items-start gap-3 rounded-[16px] border px-3 py-2.5 transition-colors ${
                        active
                          ? 'border-white/24 bg-[rgba(63,66,62,0.94)]'
                          : 'border-transparent hover:border-white/12 hover:bg-white/6'
                      }`}
                    >
                      <span className="landing-help-icon mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold">
                        {initials}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="block truncate text-[0.875rem] font-medium text-white">{name}</span>
                          {!item.read ? (
                            <span className="rounded-full bg-white/90 px-1.5 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.06em] text-[#2f312f]">
                              Nowe
                            </span>
                          ) : null}
                        </span>
                        {item.meta?.email || item.actorEmail ? (
                          <span className="block truncate text-[0.75rem] text-white/65">
                            {item.meta?.email || item.actorEmail}
                          </span>
                        ) : null}
                        {item.meta?.phone ? (
                          <span className="block truncate text-[0.75rem] text-white/70">{item.meta.phone}</span>
                        ) : null}
                        {item.summary ? (
                          <span className="mt-0.5 block truncate text-[0.75rem] text-white/60">{item.summary}</span>
                        ) : null}
                        {item.createdAt ? (
                          <span className="block text-[0.6875rem] text-white/50">
                            {formatActivityWhen(item.createdAt)}
                          </span>
                        ) : null}
                      </span>
                    </Link>
                  </li>
                );
              })
            )}
          </ul>
        </section>
      </div>

      <div className="admin-messenger__thread min-w-0">
        {selected ? (
          <section className="landing-help-card rounded-[24px] border p-5">
            <Link
              href="/admin/wiadomosci"
              className="mb-3 inline-flex min-h-11 items-center rounded-full border border-white/18 px-3 text-[0.75rem] font-semibold text-white/90 md:hidden"
            >
              Wszystkie wiadomości
            </Link>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-white/65">
                  Formularz kontaktowy
                </p>
                <h2 className="mt-1 truncate text-[1.05rem] font-semibold text-white">
                  {selected.actorName || 'Gość ze strony'}
                </h2>
                {selected.createdAt ? (
                  <p className="mt-1 text-[0.75rem] text-white/55">{formatActivityWhen(selected.createdAt)}</p>
                ) : null}
              </div>
              {!selected.read ? (
                <span className="rounded-full bg-white/90 px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.06em] text-[#2f312f]">
                  Nowe
                </span>
              ) : null}
            </div>

            <dl className="mt-4 space-y-2 text-[0.9375rem] text-white/85">
              {selected.meta?.email || selected.actorEmail ? (
                <div>
                  <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-white/55">E-mail</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${selected.meta?.email || selected.actorEmail}`}
                      className="break-all underline-offset-2 hover:underline"
                    >
                      {selected.meta?.email || selected.actorEmail}
                    </a>
                  </dd>
                </div>
              ) : null}
              {selected.meta?.phone ? (
                <div>
                  <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-white/55">Telefon</dt>
                  <dd className="mt-0.5">
                    <a href={`tel:${selected.meta.phone}`} className="underline-offset-2 hover:underline">
                      {selected.meta.phone}
                    </a>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-white/55">Wiadomość</dt>
                <dd className="mt-1 whitespace-pre-wrap leading-relaxed text-white/90">
                  {selected.meta?.message || selected.summary || 'Brak treści.'}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap gap-2">
              {selected.meta?.email || selected.actorEmail ? (
                <a
                  href={`mailto:${selected.meta?.email || selected.actorEmail}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-white/18 px-4 text-[0.8125rem] font-semibold text-white/90 hover:bg-white/8"
                >
                  Odpowiedz e-mailem
                </a>
              ) : null}
              {selected.meta?.phone ? (
                <a
                  href={`tel:${selected.meta.phone}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-white/18 px-4 text-[0.8125rem] font-semibold text-white/90 hover:bg-white/8"
                >
                  Zadzwoń
                </a>
              ) : null}
            </div>
          </section>
        ) : (
          <section className="landing-help-card hidden rounded-[24px] border p-5 md:block">
            <h2 className="text-[1rem] font-semibold text-white">Wiadomości z kontaktu</h2>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/75">
              Wybierz zgłoszenie z listy, żeby zobaczyć treść, e-mail i telefon.
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
