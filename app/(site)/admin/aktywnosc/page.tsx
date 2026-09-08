import AdminActivityFeed from '@/components/admin/AdminActivityFeed';
import PanelSection from '@/components/panel/PanelSection';
import { getAdminInbox } from '@/lib/admin/actions';

export default async function AdminActivityPage() {
  const items = await getAdminInbox();
  const unreadCount = items.filter((item) => !item.read).length;

  return (
    <div className="space-y-6">
      <PanelSection
        title="Aktywność klientek"
        hint={
          unreadCount > 0
            ? `Masz ${unreadCount} ${unreadCount === 1 ? 'nową rzecz' : 'nowych rzeczy'} do sprawdzenia: czat, kontakt ze strony, rezerwacje, odwołania treningów i zmiany na koncie.`
            : 'Tu widać czat, formularz kontaktowy, zamówienia, rezerwacje i odwołania PT oraz inne ważne zmiany na kontach.'
        }
      >
        <AdminActivityFeed items={items} />
      </PanelSection>
    </div>
  );
}
