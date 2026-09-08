import { redirect } from 'next/navigation';
import AdminContactInbox from '@/components/admin/AdminContactInbox';
import { adminMarkContactRead, getContactInbox } from '@/lib/admin/actions';
import { adminHref, readAdminClientParam } from '@/lib/admin/paths';

export default async function AdminContactMessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ client?: string; lang?: string; month?: string; id?: string }>;
}) {
  const sp = await searchParams;
  const client = readAdminClientParam(sp.client);
  if (client) {
    redirect(adminHref('/admin/klienci/wiadomosci', { client, month: sp.month }));
  }

  const selectedId = readAdminClientParam(sp.id);
  if (selectedId) {
    await adminMarkContactRead(selectedId);
  }
  const items = await getContactInbox();

  return <AdminContactInbox items={items} selectedId={selectedId} />;
}
