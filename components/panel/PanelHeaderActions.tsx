'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import PanelHeaderChrome from '@/components/panel/PanelHeaderChrome';
import type { PanelNotification } from '@/lib/konto/panel-notification-types';
import type { PanelHeaderUser } from '@/lib/konto/panel-user';
import type { LandingLang } from '@/lib/landing-locale';

export default function PanelHeaderActions({
  variant,
  compact = false,
  lang = 'pl',
  user = null,
  notifications,
}: {
  variant: 'panel' | 'admin';
  compact?: boolean;
  lang?: LandingLang;
  user?: PanelHeaderUser | null;
  notifications?: PanelNotification[];
}) {
  const router = useRouter();

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/konto/logowanie');
    router.refresh();
  }

  const ghostBtn =
    'landing-btn-ghost inline-flex items-center justify-center rounded-full border px-4 py-2 text-[0.8125rem] font-semibold text-white/90';

  if (variant === 'panel') {
    return (
      <PanelHeaderChrome
        lang={lang}
        compact={compact}
        showBookCta={!compact}
        user={user}
        notifications={notifications}
      />
    );
  }

  return (
    <div className="flex shrink-0 flex-wrap items-center gap-2">
      <Link href="/konto" className={ghostBtn}>
        Strefa klienta
      </Link>
      {compact ? null : (
        <button type="button" onClick={logout} className={ghostBtn}>
          Wyloguj się
        </button>
      )}
    </div>
  );
}
