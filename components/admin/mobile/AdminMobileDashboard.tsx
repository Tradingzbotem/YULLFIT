'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { PtSlotView } from '@/lib/calendar';
import type { AdminCalendarMutationState, AdminSlotRangeMutationState } from '@/lib/admin/actions';
import { formatPolishDayLabel } from '@/lib/admin/availability-range';
import AdminTodaySummary from '@/components/admin/mobile/AdminTodaySummary';
import AdminTodaySchedule from '@/components/admin/mobile/AdminTodaySchedule';
import AddAvailabilitySheet from '@/components/admin/mobile/AddAvailabilitySheet';
import AdminActivityFeed from '@/components/admin/AdminActivityFeed';
import type { AdminInboxItem } from '@/lib/admin/activity';
import Link from 'next/link';

export default function AdminMobileDashboard({
  date,
  slots,
  newMessageCount,
  unreadActivityCount = 0,
  inbox = [],
  createRangeAction,
  deleteAction,
}: {
  date: string;
  slots: PtSlotView[];
  newMessageCount: number;
  unreadActivityCount?: number;
  inbox?: AdminInboxItem[];
  createRangeAction: (
    prev: AdminSlotRangeMutationState,
    formData: FormData,
  ) => Promise<AdminSlotRangeMutationState>;
  deleteAction: (
    prev: AdminCalendarMutationState,
    formData: FormData,
  ) => Promise<AdminCalendarMutationState>;
}) {
  const router = useRouter();
  const [sheetOpen, setSheetOpen] = useState(false);
  const schedule = [...slots].sort((a, b) => a.time.localeCompare(b.time));
  const bookedCount = schedule.filter((slot) => slot.status === 'booked').length;
  const availableCount = schedule.filter((slot) => slot.status === 'available').length;

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/konto/logowanie');
    router.refresh();
  }

  return (
    <div className="admin-mobile-dashboard space-y-5">
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="landing-section-intro__label text-[0.6875rem] font-semibold uppercase tracking-[0.14em]">
            YullFit Admin
          </p>
          <h1 className="mt-1 text-[1.7rem] font-semibold tracking-tight text-white">Dzisiaj</h1>
          <p className="mt-1 text-[0.975rem] text-white/75">{formatPolishDayLabel(date)}</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="landing-btn-ghost min-h-11 shrink-0 rounded-full border px-3 text-[0.75rem] font-semibold text-white/90"
        >
          Wyloguj
        </button>
      </header>

      <AdminTodaySummary
        bookedCount={bookedCount}
        availableCount={availableCount}
        newMessageCount={newMessageCount}
        unreadActivityCount={unreadActivityCount}
      />

      {unreadActivityCount > 0 ? (
        <section className="landing-help-card rounded-[22px] border p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-[1.05rem] font-semibold text-white">Nowe zgłoszenia</h2>
            <Link href="/admin/aktywnosc" className="text-[0.75rem] font-semibold text-white/80">
              Wszystkie
            </Link>
          </div>
          <AdminActivityFeed items={inbox} compact />
        </section>
      ) : null}

      <button
        type="button"
        onClick={() => setSheetOpen(true)}
        className="landing-btn-primary flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-[1rem] font-semibold text-white"
      >
        <Plus className="h-5 w-5" strokeWidth={2} aria-hidden />
        Dodaj wolne terminy
      </button>

      <div className="grid grid-cols-3 gap-2">
        {[
          { href: '/admin/wymiary', label: 'Wymiary' },
          { href: '/admin/zdjecia', label: 'Zdjęcia' },
          { href: '/admin/cele', label: 'Cele' },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex min-h-11 items-center justify-center rounded-[16px] border border-white/14 bg-white/6 px-2 text-center text-[0.75rem] font-semibold text-white/90"
          >
            {item.label}
          </Link>
        ))}
      </div>

      <AdminTodaySchedule
        slots={schedule}
        bookedCount={bookedCount}
        availableCount={availableCount}
        deleteAction={deleteAction}
      />

      <AddAvailabilitySheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        defaultDate={date}
        createRangeAction={createRangeAction}
      />
    </div>
  );
}
