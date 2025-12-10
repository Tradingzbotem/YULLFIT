import { cookies } from 'next/headers';

export default async function UnreadBadge({ client, latestId }: { client: string | null; latestId?: string }) {
  if (!client || !latestId) return null;

  const key = `admin_chat_seen_${encodeURIComponent(client)}`;
  const cookieStore = await cookies();
  const seen = cookieStore.get(key)?.value;

  // Jeśli latestId różni się od seen => jest nowe
  const hasUnread = !seen || seen !== latestId;

  if (!hasUnread) return null;

  return (
    <span
      aria-label="nieprzeczytane"
      className="ml-2 inline-block h-2 w-2 rounded-full bg-fuchsia-500 align-middle"
    />
  );
}


