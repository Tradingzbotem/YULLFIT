import Link from 'next/link';
import PanelSection from '@/components/panel/PanelSection';

export default function AdminNeedClient({ title }: { title: string }) {
  return (
    <PanelSection title={title} hint="Dane szczegółowe są przypisane do konkretnej klientki.">
      <p className="text-[0.9375rem] leading-relaxed text-[#4a4e4a]">
        Wybierz osobę w zakładce Klienci, a potem otwórz wymiary, zdjęcia, cele albo kalendarz w jej profilu.
      </p>
      <Link
        href="/admin/klienci"
        className="mt-4 inline-flex min-h-11 items-center rounded-full border border-black/10 px-4 py-2.5 text-[0.8125rem] font-semibold text-[#2f312f] hover:bg-black/5"
      >
        Lista klientów
      </Link>
    </PanelSection>
  );
}
