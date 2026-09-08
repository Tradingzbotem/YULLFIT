import AdminClientTabs from '@/components/admin/AdminClientTabs';
import AdminDeleteClientButton from '@/components/admin/AdminDeleteClientButton';
import ClientBookingPermissionToggle from '@/components/admin/ClientBookingPermissionToggle';
import ClientChatPermissionToggle from '@/components/admin/ClientChatPermissionToggle';
import ClientListSidebar from '@/components/admin/ClientListSidebar';
import PanelSection from '@/components/panel/PanelSection';
import { loadAdminPageContext } from '@/lib/admin/context';

export default async function AdminClientsPage({
  searchParams,
}: {
  searchParams: Promise<{ client?: string; lang?: string; month?: string }>;
}) {
  const ctx = await loadAdminPageContext(await searchParams);

  if (!ctx.client) {
    return (
      <ClientListSidebar
        clients={ctx.clients}
        selected={ctx.selectedEmail}
        month={ctx.monthParam}
        basePath="/admin/klienci"
      />
    );
  }

  return (
    <div className="space-y-5">
      <AdminClientTabs clients={ctx.clients} selected={ctx.selectedEmail} month={ctx.monthParam} />

      <PanelSection title={ctx.client.name || ctx.client.email} hint={`Konto · ${ctx.client.email}`}>
        {ctx.client.phone ? (
          <p className="mb-3 text-[0.9375rem] text-[#2f312f]">
            Telefon:{' '}
            <a href={`tel:${ctx.client.phone}`} className="font-medium underline-offset-2 hover:underline">
              {ctx.client.phone}
            </a>
          </p>
        ) : null}
        <p className="text-[0.9375rem] leading-relaxed text-[#2f312f]">
          Wymiary, zdjęcia, cele i kalendarz tej osoby są w zakładkach powyżej. Tu zmienisz dostęp do czatu i treningów
          PT albo usuniesz konto.
        </p>
        <ClientBookingPermissionToggle
          clientEmail={ctx.client.email}
          enabled={ctx.client.canBookPersonalTraining}
          copy={ctx.copy.booking}
        />
        <ClientChatPermissionToggle
          clientEmail={ctx.client.email}
          enabled={ctx.client.canChatWithYuliia}
          copy={ctx.copy.chatAccess}
        />
        <AdminDeleteClientButton clientEmail={ctx.client.email} clientName={ctx.client.name} />
      </PanelSection>
    </div>
  );
}
