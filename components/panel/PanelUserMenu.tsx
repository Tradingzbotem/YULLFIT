'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useId, useRef } from 'react';
import { ChevronDown, LogOut, Settings, Shield, UserRound } from 'lucide-react';
import PanelDropdown from '@/components/panel/PanelDropdown';
import type { LandingCopy } from '@/lib/landing-copy';
import { withLandingLang, type LandingLang } from '@/lib/landing-locale';
import { panelInitial, type PanelHeaderUser } from '@/lib/konto/panel-user';

export default function PanelUserMenu({
  open,
  onOpen,
  onClose,
  user,
  compact = false,
  lang,
  copy,
}: {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  user: PanelHeaderUser;
  compact?: boolean;
  lang: LandingLang;
  copy: LandingCopy['panel'];
}) {
  const router = useRouter();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const menuId = useId();
  const initial = panelInitial(user.name, user.email);
  const label = user.name || user.email || copy.chrome.accountMenuAria;

  async function logout() {
    onClose();
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push(withLandingLang('/konto/logowanie', lang));
    router.refresh();
  }

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        className="panel-chrome-user"
        aria-label={copy.chrome.accountMenuAria}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => (open ? onClose() : onOpen())}
      >
        <span className="panel-chrome-avatar" aria-hidden>
          {user.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.photoUrl}
              alt=""
              className="h-full w-full object-cover"
              onError={(event) => {
                event.currentTarget.style.display = 'none';
                const fallback = event.currentTarget.nextElementSibling;
                if (fallback instanceof HTMLElement) fallback.hidden = false;
              }}
            />
          ) : null}
          <span hidden={Boolean(user.photoUrl)}>{initial}</span>
        </span>
        {compact ? null : (
          <span className="hidden max-w-[7.5rem] truncate text-[0.8125rem] font-semibold sm:inline">
            {label}
          </span>
        )}
        <ChevronDown className="hidden h-3.5 w-3.5 opacity-80 sm:block" strokeWidth={2} aria-hidden />
      </button>
      <PanelDropdown
        open={open}
        onClose={onClose}
        triggerRef={triggerRef}
        width={228}
        id={menuId}
        labelledBy={titleId}
        role="menu"
      >
        <p id={titleId} className="sr-only">
          {copy.chrome.accountMenuAria}
        </p>
        <div className="flex flex-col p-1.5">
          <Link
            href={withLandingLang('/konto', lang)}
            role="menuitem"
            onClick={onClose}
            className="panel-chrome-menu-item"
          >
            <UserRound className="h-4 w-4" strokeWidth={1.8} aria-hidden />
            {copy.chrome.profile}
          </Link>
          <Link
            href={withLandingLang('/konto/ustawienia', lang)}
            role="menuitem"
            onClick={onClose}
            className="panel-chrome-menu-item"
          >
            <Settings className="h-4 w-4" strokeWidth={1.8} aria-hidden />
            {copy.nav.settings}
          </Link>
          {user.isAdmin ? (
            <Link href="/admin" role="menuitem" onClick={onClose} className="panel-chrome-menu-item">
              <Shield className="h-4 w-4" strokeWidth={1.8} aria-hidden />
              {copy.chrome.adminPanel}
            </Link>
          ) : null}
          <button type="button" role="menuitem" onClick={logout} className="panel-chrome-menu-item">
            <LogOut className="h-4 w-4" strokeWidth={1.8} aria-hidden />
            {copy.chrome.logout}
          </button>
        </div>
      </PanelDropdown>
    </div>
  );
}
