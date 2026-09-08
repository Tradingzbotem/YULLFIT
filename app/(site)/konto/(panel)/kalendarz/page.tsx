import { getLandingCopy } from '@/lib/landing-copy';
import { parseLandingLang, withLandingLang } from '@/lib/landing-locale';
import { formatMonthParam, parseMonthParam, shiftMonth } from '@/lib/calendar';
import PanelSection from '@/components/panel/PanelSection';
import MonthCalendar from '@/components/panel/MonthCalendar';
import {
  bookPtSlotAction,
  cancelPtSlotAction,
  getAvailablePtSlotsForMonth,
  getCanBookPersonalTraining,
  getMonthCalendarEvents,
} from '@/app/(site)/konto/actions';

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; month?: string }>;
}) {
  const sp = await searchParams;
  const lang = parseLandingLang(sp.lang);
  const c = getLandingCopy(lang).panel;
  const { year, month } = parseMonthParam(sp.month);
  const prev = shiftMonth(year, month, -1);
  const next = shiftMonth(year, month, 1);
  const monthParam = formatMonthParam(year, month);
  const canBook = await getCanBookPersonalTraining();
  const [events, slots] = await Promise.all([
    getMonthCalendarEvents(monthParam),
    canBook ? getAvailablePtSlotsForMonth(monthParam) : Promise.resolve([]),
  ]);

  return (
    <PanelSection title={c.tiles.calendar.title} hint={canBook ? c.booking.hint : c.calendarHint}>
      <MonthCalendar
        year={year}
        month={month}
        events={events}
        copy={c.calendar}
        saveLabels={{ save: c.save, saving: c.saving }}
        mode="client"
        prevHref={withLandingLang(`/konto/kalendarz?month=${formatMonthParam(prev.year, prev.month)}`, lang)}
        nextHref={withLandingLang(`/konto/kalendarz?month=${formatMonthParam(next.year, next.month)}`, lang)}
        booking={
          canBook
            ? {
                enabled: true,
                slots,
                copy: c.booking,
                bookAction: bookPtSlotAction,
                cancelAction: cancelPtSlotAction,
              }
            : undefined
        }
      />
    </PanelSection>
  );
}
