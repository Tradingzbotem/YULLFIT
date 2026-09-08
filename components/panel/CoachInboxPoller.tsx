'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

const POLL_MS = 8000;

export default function CoachInboxPoller({
  unreadId,
  toastMessage,
}: {
  unreadId: string | null;
  toastMessage: string;
}) {
  const router = useRouter();
  const lastId = useRef(unreadId);

  useEffect(() => {
    lastId.current = unreadId;
  }, [unreadId]);

  useEffect(() => {
    let cancelled = false;

    async function tick() {
      try {
        const res = await fetch('/api/konto/coach-inbox', { cache: 'no-store' });
        if (!res.ok || cancelled) return;
        const data = (await res.json()) as { unread?: { id?: string } | null };
        const nextId = data.unread?.id ?? null;
        if (nextId && nextId !== lastId.current) {
          window.dispatchEvent(new CustomEvent('toast', { detail: { message: toastMessage } }));
        }
        if (nextId !== lastId.current) {
          lastId.current = nextId;
          router.refresh();
        }
      } catch {
        /* ignore polling errors */
      }
    }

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
  }, [router, toastMessage]);

  return null;
}
