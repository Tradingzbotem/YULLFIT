import AdminBodyCardReadonly from '@/components/admin/AdminBodyCardReadonly';
import AdminClientTabs from '@/components/admin/AdminClientTabs';
import AdminNeedClient from '@/components/admin/AdminNeedClient';
import { loadAdminPageContext } from '@/lib/admin/context';

export default async function AdminPhotosPage({
  searchParams,
}: {
  searchParams: Promise<{ client?: string; lang?: string; month?: string }>;
}) {
  const ctx = await loadAdminPageContext(await searchParams);

  return (
    <div className="space-y-5">
      <AdminClientTabs clients={ctx.clients} selected={ctx.selectedEmail} month={ctx.monthParam} />
      {!ctx.client ? (
        <AdminNeedClient title="Zdjęcia od klientek" />
      ) : (
        <AdminBodyCardReadonly copy={ctx.copy} cards={ctx.client.bodyCards} variant="photos" />
      )}
    </div>
  );
}
