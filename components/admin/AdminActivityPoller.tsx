'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

const POLL_MS = 4000;

export default function AdminActivityPoller({ unreadCount }: { unreadCount: number }) {
  const router = useRouter();
  const lastCount = useRef(unreadCount);
  const lastTitle = useRef<string | null>(null);
  const lastId = useRef<string | null>(null);

  useEffect(() => {
    lastCount.current = unreadCount;
  }, [unreadCount]);

  useEffect(() => {
    let cancelled = false;

    async function tick() {
      try {
        const res = await fetch('/api/admin/activity', { cache: 'no-store' });
        if (!res.ok || cancelled) return;
        const data = (await res.json()) as {
          unreadCount?: number;
          latest?: { id?: string; title?: string } | null;
        };
        const next = Number(data.unreadCount ?? 0);
        const title = data.latest?.title ?? null;
        const id = data.latest?.id ?? null;
        if (next > lastCount.current || (lastId.current && id && id !== lastId.current && next > 0)) {
          window.dispatchEvent(
            new CustomEvent('toast', {
              detail: { message: title ? `Nowa aktywność: ${title}` : 'Nowa aktywność w adminie' },
            }),
          );
        }
        if (next !== lastCount.current || title !== lastTitle.current || id !== lastId.current) {
          lastCount.current = next;
          lastTitle.current = title;
          lastId.current = id;
          router.refresh();
        }
      } catch {
        /* ignore polling errors */
      }
    }

    void tick();
    const interval = window.setInterval(tick, POLL_MS);
    const onFocus = () => {
      void tick();
    };
    window.addEventListener('focus', onFocus);
    window.addEventListener('visibilitychange', onFocus);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('visibilitychange', onFocus);
    };
  }, [router]);

  return null;
}
