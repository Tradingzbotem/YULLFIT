import AdminYuliaCalendarSection from '@/components/admin/AdminYuliaCalendarSection';
import { getAdminPersonalCalendarHistory } from '@/lib/admin/actions';
import { loadAdminPageContext } from '@/lib/admin/context';

export default async function AdminPersonalCalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; month?: string }>;
}) {
  const ctx = await loadAdminPageContext(await searchParams);
  const events = await getAdminPersonalCalendarHistory();

  return (
    <AdminYuliaCalendarSection
      year={ctx.year}
      month={ctx.month}
      events={events}
      copy={ctx.copy}
    />
  );
}
