'use client';

import Link from 'next/link';
import {
  ACTIVITY_TYPE_LABELS,
  formatActivityWhen,
  type AdminInboxItem,
} from '@/lib/admin/activity-model';
import { adminMarkAllInboxReadAction, adminMarkInboxItemReadAction } from '@/lib/admin/actions';

function typeTone(type: AdminInboxItem['type']) {
  if (type === 'chat' || type === 'contact' || type === 'order' || type === 'cancel') return 'is-urgent';
  if (type === 'booking' || type === 'register') return 'is-action';
  return '';
}

export default function AdminActivityFeed({
  items,
  compact = false,
}: {
  items: AdminInboxItem[];
  compact?: boolean;
}) {
  const unread = items.filter((item) => !item.read);
  const visible = compact ? unread.slice(0, 6) : items;

  if (visible.length === 0) {
    return (
      <p className="text-[0.9375rem] leading-relaxed text-[#4a4e4a]">
        {compact ? 'Brak nowych zgłoszeń.' : 'Nie ma jeszcze żadnej aktywności klientek.'}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {!compact && unread.length > 0 ? (
        <form action={adminMarkAllInboxReadAction}>
          <button
            type="submit"
            className="landing-btn-ghost rounded-full border px-4 py-2.5 text-[0.8125rem] font-semibold text-[#2f312f]"
          >
            Oznacz wszystkie jako przeczytane
          </button>
        </form>
      ) : null}

      <ul className="space-y-2.5">
        {visible.map((item) => (
          <li
            key={item.id}
            className={`admin-activity-item rounded-[18px] border px-4 py-3.5 ${
              item.read ? 'is-read' : 'is-unread'
            } ${typeTone(item.type)}`}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2">
                  <span className="admin-activity-type">{ACTIVITY_TYPE_LABELS[item.type]}</span>
                  {!item.read ? <span className="admin-activity-new">Nowe</span> : null}
                </p>
                <p className="admin-activity-title mt-1 text-[0.95rem] font-semibold text-[#2f312f]">{item.title}</p>
                {item.summary ? (
                  <p className="admin-activity-summary mt-1 text-[0.875rem] leading-relaxed text-[#4a4e4a]">{item.summary}</p>
                ) : null}
                <p className="admin-activity-when mt-1 text-[0.75rem] text-[#6b716b]">{formatActivityWhen(item.createdAt)}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={item.href}
                  className="rounded-full border border-black/10 px-3 py-2 text-[0.75rem] font-semibold text-[#2f312f] hover:bg-black/5"
                >
                  Otwórz
                </Link>
                {!item.read ? (
                  <form action={adminMarkInboxItemReadAction}>
                    <input type="hidden" name="id" value={item.id} />
                    <input type="hidden" name="sourceId" value={item.sourceId} />
                    <input type="hidden" name="synthetic" value={item.synthetic ? '1' : '0'} />
                    <input type="hidden" name="type" value={item.type} />
                    <input type="hidden" name="title" value={item.title} />
                    <input type="hidden" name="summary" value={item.summary} />
                    <input type="hidden" name="href" value={item.href} />
                    <input type="hidden" name="actorEmail" value={item.actorEmail ?? ''} />
                    <input type="hidden" name="actorName" value={item.actorName ?? ''} />
                    <input type="hidden" name="createdAt" value={item.createdAt} />
                    <button
                      type="submit"
                      className="rounded-full border border-black/10 px-3 py-2 text-[0.75rem] font-semibold text-[#2f312f] hover:bg-black/5"
                    >
                      Przeczytane
                    </button>
                  </form>
                ) : null}
              </div>
            </div>
            {!compact && item.meta && (item.meta.phone || item.meta.email || item.meta.message || item.meta.date) ? (
              <dl className="mt-3 grid gap-1.5 border-t border-black/8 pt-3 text-[0.8125rem] text-[#3d423d]">
                {item.actorName ? (
                  <div>
                    <dt className="inline font-semibold">Imię: </dt>
                    <dd className="inline">{item.actorName}</dd>
                  </div>
                ) : null}
                {item.meta.email ? (
                  <div>
                    <dt className="inline font-semibold">E-mail: </dt>
                    <dd className="inline">{item.meta.email}</dd>
                  </div>
                ) : null}
                {item.meta.phone ? (
                  <div>
                    <dt className="inline font-semibold">Telefon: </dt>
                    <dd className="inline">{item.meta.phone}</dd>
                  </div>
                ) : null}
                {item.meta.date || item.meta.time ? (
                  <div>
                    <dt className="inline font-semibold">Termin: </dt>
                    <dd className="inline">
                      {[item.meta.date, item.meta.time ? `o ${item.meta.time}` : null].filter(Boolean).join(' ')}
                    </dd>
                  </div>
                ) : null}
                {item.meta.program ? (
                  <div>
                    <dt className="inline font-semibold">Program: </dt>
                    <dd className="inline">{item.meta.program}</dd>
                  </div>
                ) : null}
                {item.meta.message ? (
                  <div>
                    <dt className="font-semibold">Wiadomość</dt>
                    <dd className="mt-1 whitespace-pre-wrap">{item.meta.message}</dd>
                  </div>
                ) : null}
              </dl>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
