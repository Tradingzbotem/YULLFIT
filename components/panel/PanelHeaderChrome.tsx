'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import PanelNotificationsMenu from '@/components/panel/PanelNotificationsMenu';
import PanelUserMenu from '@/components/panel/PanelUserMenu';
import { getLandingCopy } from '@/lib/landing-copy';
import { withLandingLang, type LandingLang } from '@/lib/landing-locale';
import type { PanelNotification } from '@/lib/konto/panel-notification-types';
import type { PanelHeaderUser } from '@/lib/konto/panel-user';

type OpenMenu = 'none' | 'notifications' | 'user';

const POLL_MS = 8000;

export default function PanelHeaderChrome({
  lang,
  compact = false,
  showBookCta = false,
  user: initialUser = null,
  notifications: initialNotifications,
}: {
  lang: LandingLang;
  compact?: boolean;
  showBookCta?: boolean;
  user?: PanelHeaderUser | null;
  notifications?: PanelNotification[];
}) {
  const copy = getLandingCopy(lang);
  const [open, setOpen] = useState<OpenMenu>('none');
  const [user, setUser] = useState<PanelHeaderUser | null>(initialUser);
  const [items, setItems] = useState<PanelNotification[]>(initialNotifications ?? []);
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    setUser(initialUser);
  }, [initialUser]);

  useEffect(() => {
    function onUserUpdated(event: Event) {
      const detail = (event as CustomEvent<{ photoUrl?: string | null }>).detail;
      setUser((prev) => (prev ? { ...prev, photoUrl: detail?.photoUrl ?? null } : prev));
    }
    window.addEventListener('panel-user-updated', onUserUpdated);
    return () => window.removeEventListener('panel-user-updated', onUserUpdated);
  }, []);

  useEffect(() => {
    if (initialNotifications !== undefined) setItems(initialNotifications);
  }, [initialNotifications]);

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        const [meRes, noticeRes] = await Promise.all([
          fetch('/api/auth/me', { cache: 'no-store' }),
          fetch('/api/konto/notifications', { cache: 'no-store' }),
        ]);
        if (!alive) return;
        if (meRes?.ok) {
          const data = (await meRes.json()) as Partial<PanelHeaderUser> & { email?: string | null };
          if (data?.email) {
            setUser({
              email: data.email,
              name: data.name ?? '',
              photoUrl: data.photoUrl ?? null,
              isAdmin: Boolean(data.isAdmin),
            });
          }
        }
        if (noticeRes?.ok) {
          const data = (await noticeRes.json()) as { items?: PanelNotification[] };
          setItems(Array.isArray(data.items) ? data.items : []);
        }
      } catch {
        /* keep current */
      }
    }

    void load();
    const interval = window.setInterval(() => {
      void load();
    }, POLL_MS);
    const onFocus = () => {
      void load();
    };
    window.addEventListener('focus', onFocus);
    window.addEventListener('visibilitychange', onFocus);
    return () => {
      alive = false;
      window.clearInterval(interval);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('visibilitychange', onFocus);
    };
  }, [initialUser]);

  const close = useCallback(() => setOpen('none'), []);

  const dismiss = useCallback((id: string) => {
    setDismissedIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });

    void fetch(`/api/konto/notifications?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
      cache: 'no-store',
    }).then((res) => {
      if (res.ok) return;
      setDismissedIds((prev) => {
        if (!prev.has(id)) return prev;
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }).catch(() => {
      setDismissedIds((prev) => {
        if (!prev.has(id)) return prev;
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    });
  }, []);

  const visibleItems = dismissedIds.size === 0 ? items : items.filter((item) => !dismissedIds.has(item.id));

  if (!user && !showBookCta) return null;

  return (
    <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
      {showBookCta ? (
        <Link
          href={withLandingLang('/kontakt', lang)}
          className="landing-nav__cta inline-flex shrink-0 items-center justify-center rounded-full px-3.5 py-2 text-xs font-semibold sm:px-5 sm:text-sm"
        >
          {copy.nav.book}
        </Link>
      ) : null}
      {user ? (
        <>
          <PanelNotificationsMenu
            open={open === 'notifications'}
            onOpen={() => setOpen('notifications')}
            onClose={close}
            onDismiss={dismiss}
            items={visibleItems}
            lang={lang}
            copy={copy.panel}
          />
          <PanelUserMenu
            open={open === 'user'}
            onOpen={() => setOpen('user')}
            onClose={close}
            user={user}
            compact={compact}
            lang={lang}
            copy={copy.panel}
          />
        </>
      ) : null}
    </div>
  );
}
