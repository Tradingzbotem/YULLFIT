import type { LandingCopy } from '@/lib/landing-copy';
import { formatMonthParam, shiftMonth, type PtSlotView } from '@/lib/calendar';
import PanelSection from '@/components/panel/PanelSection';
import PtAvailabilityCalendar from '@/components/admin/PtAvailabilityCalendar';
import AdminSlotsList from '@/components/admin/AdminSlotsList';
import {
  adminCreatePtSlotRangeAction,
  adminDeleteAvailablePtSlotsOnDateAction,
  adminDeletePtSlotAction,
  adminReleasePtSlotAction,
} from '@/lib/admin/actions';

export default function AdminPtAvailabilitySection({
  year,
  month,
  slots,
  clientEmail,
  copy,
}: {
  year: number;
  month: number;
  slots: PtSlotView[];
  clientEmail?: string;
  copy: LandingCopy['panel'];
}) {
  const prev = shiftMonth(year, month, -1);
  const next = shiftMonth(year, month, 1);
  const clientQ = clientEmail ? `&client=${encodeURIComponent(clientEmail)}` : '';

  return (
    <PanelSection title={copy.booking.adminTitle} hint={copy.booking.adminHint}>
      <PtAvailabilityCalendar
        year={year}
        month={month}
        slots={slots}
        copy={copy}
        prevHref={`/admin/terminy?month=${formatMonthParam(prev.year, prev.month)}${clientQ}`}
        nextHref={`/admin/terminy?month=${formatMonthParam(next.year, next.month)}${clientQ}`}
        createRangeAction={adminCreatePtSlotRangeAction}
        deleteAction={adminDeletePtSlotAction}
        deleteAvailableOnDateAction={adminDeleteAvailablePtSlotsOnDateAction}
        releaseAction={adminReleasePtSlotAction}
      />
      <div className="mt-5 max-h-[22rem] overflow-y-auto rounded-[18px] border border-[rgba(55,58,54,0.12)] bg-white/55 p-4 sm:p-5">
        <p className="mb-1 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#5a6458]">
          Data · godzina · status · klient
        </p>
        <AdminSlotsList slots={slots} deleteAction={adminDeletePtSlotAction} />
      </div>
    </PanelSection>
  );
}
