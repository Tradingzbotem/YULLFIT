import AdminCalendarSection from '@/components/admin/AdminCalendarSection';
import AdminClientTabs from '@/components/admin/AdminClientTabs';
import AdminNeedClient from '@/components/admin/AdminNeedClient';
import { getAdminCalendarEvents } from '@/lib/admin/actions';
import { loadAdminPageContext } from '@/lib/admin/context';

export default async function AdminCalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ client?: string; lang?: string; month?: string }>;
}) {
  const ctx = await loadAdminPageContext(await searchParams);
  const events = ctx.selectedEmail
    ? await getAdminCalendarEvents(ctx.selectedEmail, ctx.monthParam)
    : [];

  return (
    <div className="space-y-5">
      <AdminClientTabs clients={ctx.clients} selected={ctx.selectedEmail} month={ctx.monthParam} />
      {!ctx.client ? (
        <AdminNeedClient title="Kalendarz treningów" />
      ) : (
        <AdminCalendarSection
          clientEmail={ctx.client.email}
          year={ctx.year}
          month={ctx.month}
          events={events}
          copy={ctx.copy}
        />
      )}
    </div>
  );
}
