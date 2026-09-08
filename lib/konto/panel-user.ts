export type PanelHeaderUser = {
  email: string;
  name: string;
  photoUrl: string | null;
  isAdmin: boolean;
};

function isUsableName(value?: string | null): value is string {
  const trimmed = value?.trim() ?? '';
  return Boolean(trimmed) && !/^yullfit user$/i.test(trimmed);
}

export function panelDisplayName(email: string, profileName?: string | null): string {
  if (isUsableName(profileName)) {
    return profileName.trim().split(/\s+/)[0] ?? profileName.trim();
  }
  const local = email.split('@')[0] ?? '';
  if (!local || local === 'demo') return '';
  return local.charAt(0).toUpperCase() + local.slice(1);
}

export function panelInitial(name: string, email: string): string {
  const source = name.trim() || email.trim();
  const letter = source.charAt(0);
  return letter ? letter.toUpperCase() : '?';
}

export function asPanelPhotoUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const url = value.trim();
  if (!url || url.includes('..')) return null;
  if (url.startsWith('/uploads/')) return url;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    return url;
  } catch {
    return null;
  }
}
