export const ADMIN_CLIENT_CHAT_PATH = '/admin/klienci/wiadomosci';
export const ADMIN_CONTACT_PATH = '/admin/wiadomosci';

export function adminHref(
  path: string,
  params?: { client?: string | null; month?: string | null; id?: string | null },
) {
  const q = new URLSearchParams();
  if (params?.client) q.set('client', params.client);
  if (params?.month) q.set('month', params.month);
  if (params?.id) q.set('id', params.id);
  const qs = q.toString();
  return qs ? `${path}?${qs}` : path;
}

export function adminContactHref(sourceId?: string | null) {
  return adminHref(ADMIN_CONTACT_PATH, { id: sourceId });
}

export function readAdminClientParam(value?: string | null) {
  if (!value) return undefined;
  try {
    return decodeURIComponent(value).trim() || undefined;
  } catch {
    return value.trim() || undefined;
  }
}
