import AdminPtAvailabilitySection from '@/components/admin/AdminPtAvailabilitySection';
import { getAdminPtSlots } from '@/lib/admin/actions';
import { loadAdminPageContext } from '@/lib/admin/context';

export default async function AdminSlotsPage({
  searchParams,
}: {
  searchParams: Promise<{ client?: string; lang?: string; month?: string }>;
}) {
  const ctx = await loadAdminPageContext(await searchParams);
  const slots = await getAdminPtSlots(ctx.monthParam);

  return (
    <AdminPtAvailabilitySection
      year={ctx.year}
      month={ctx.month}
      slots={slots}
      clientEmail={ctx.selectedEmail}
      copy={ctx.copy}
    />
  );
}
