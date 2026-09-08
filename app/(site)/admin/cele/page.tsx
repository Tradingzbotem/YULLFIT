import AdminBriefSection from '@/components/admin/AdminBriefSection';
import AdminClientTabs from '@/components/admin/AdminClientTabs';
import AdminNeedClient from '@/components/admin/AdminNeedClient';
import { loadAdminPageContext } from '@/lib/admin/context';

export default async function AdminGoalsPage({
  searchParams,
}: {
  searchParams: Promise<{ client?: string; lang?: string; month?: string }>;
}) {
  const ctx = await loadAdminPageContext(await searchParams);

  return (
    <div className="space-y-5">
      <AdminClientTabs clients={ctx.clients} selected={ctx.selectedEmail} month={ctx.monthParam} />
      {!ctx.client ? (
        <AdminNeedClient title="Cele i zastrzeżenia" />
      ) : (
        <AdminBriefSection
          brief={ctx.client.brief}
          copy={{
            goalsLabel: ctx.copy.goalsLabel,
            restrictionsLabel: ctx.copy.restrictionsLabel,
          }}
        />
      )}
    </div>
  );
}
