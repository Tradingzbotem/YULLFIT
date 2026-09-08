export function isAdminPath(pathname: string | null | undefined) {
  return Boolean(pathname?.startsWith('/admin'));
}

export function isAuthPath(pathname: string | null | undefined) {
  return pathname === '/konto/logowanie' || pathname === '/konto/rejestracja';
}

export function isPanelPath(pathname: string | null | undefined) {
  return Boolean(pathname?.startsWith('/konto') && !isAuthPath(pathname));
}

export function isPublicAppPath(pathname: string | null | undefined) {
  return !isAdminPath(pathname) && !isPanelPath(pathname);
}

export function panelPageKey(pathname: string | null | undefined) {
  if (!pathname || pathname === '/konto') return 'overview' as const;
  if (pathname.startsWith('/konto/kalendarz')) return 'calendar' as const;
  if (pathname.startsWith('/konto/wymiary')) return 'card' as const;
  if (pathname.startsWith('/konto/kalorie')) return 'calories' as const;
  if (pathname.startsWith('/konto/online-coaching') || pathname.startsWith('/konto/ebooki')) {
    return 'onlineCoaching' as const;
  }
  if (pathname.startsWith('/konto/trener')) return 'coach' as const;
  if (pathname.startsWith('/konto/ustawienia')) return 'settings' as const;
  return 'overview' as const;
}
