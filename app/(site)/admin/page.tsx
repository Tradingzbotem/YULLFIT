import AdminHome from '@/components/admin/AdminHome';
import { getAdminUpcomingBookedSlots, getContactInbox } from '@/lib/admin/actions';
import { loadAdminPageContext } from '@/lib/admin/context';
import { todayLocal } from '@/lib/calendar';

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ client?: string; lang?: string; month?: string }>;
}) {
  const ctx = await loadAdminPageContext(await searchParams);
  const today = todayLocal();
  const [upcomingTrainings, contactMessages] = await Promise.all([
    getAdminUpcomingBookedSlots(),
    getContactInbox(),
  ]);

  return (
    <AdminHome
      clients={ctx.clients}
      contactMessages={contactMessages}
      upcomingTrainings={upcomingTrainings}
      today={today}
      month={ctx.monthParam}
    />
  );
}
