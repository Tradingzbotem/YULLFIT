export const ADMIN_ACTIVITY_OWNER = '__yullfit_admin_activity__';

export const ADMIN_ACTIVITY_TYPES = [
  'chat',
  'contact',
  'order',
  'booking',
  'cancel',
  'body_card',
  'brief',
  'register',
] as const;

export type AdminActivityType = (typeof ADMIN_ACTIVITY_TYPES)[number];

export type AdminActivityMeta = {
  phone?: string;
  email?: string;
  message?: string;
  program?: string;
  date?: string;
  time?: string;
};

export type AdminActivityPayload = {
  kind: 'admin_activity';
  type: AdminActivityType;
  title: string;
  summary: string;
  actorEmail?: string;
  actorName?: string;
  href: string;
  read: boolean;
  date: string;
  createdAt: string;
  sourceId: string;
  meta?: AdminActivityMeta;
};

export type AdminInboxItem = AdminActivityPayload & {
  id: string;
  synthetic?: boolean;
};

export const ACTIVITY_TYPE_LABELS: Record<AdminActivityType, string> = {
  chat: 'Czat',
  contact: 'Kontakt ze strony',
  order: 'Zamówienie',
  booking: 'Rezerwacja PT',
  cancel: 'Odwołanie PT',
  body_card: 'Wymiary',
  brief: 'Cele',
  register: 'Nowe konto',
};

export function formatActivityWhen(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString('pl-PL', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function clipText(value: string, max = 140): string {
  const text = value.replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trim()}…`;
}

export function activityActorHref(path: string, email?: string | null) {
  if (!email) return path;
  return `${path}?client=${encodeURIComponent(email)}`;
}

export function activityContactHref(sourceId?: string | null) {
  if (!sourceId) return '/admin/wiadomosci';
  return `/admin/wiadomosci?id=${encodeURIComponent(sourceId)}`;
}

export function isAdminActivityPayload(value: unknown): value is AdminActivityPayload {
  if (!value || typeof value !== 'object') return false;
  const row = value as Partial<AdminActivityPayload>;
  return row.kind === 'admin_activity' && typeof row.type === 'string' && typeof row.sourceId === 'string';
}
