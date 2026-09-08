import type { LandingCopy } from '@/lib/landing-copy';
import { formatMonthParam, shiftMonth, type CalendarEventView } from '@/lib/calendar';
import PanelSection from '@/components/panel/PanelSection';
import YuliaAppointmentCalendar from '@/components/admin/YuliaAppointmentCalendar';
import {
  adminDeletePersonalCalendarEventAction,
  adminSavePersonalCalendarEventAction,
} from '@/lib/admin/actions';

export default function AdminYuliaCalendarSection({
  year,
  month,
  events,
  copy,
}: {
  year: number;
  month: number;
  events: CalendarEventView[];
  copy: LandingCopy['panel'];
}) {
  const prev = shiftMonth(year, month, -1);
  const next = shiftMonth(year, month, 1);

  return (
    <PanelSection title={copy.personalCalendar.title} hint={copy.personalCalendar.hint}>
      <YuliaAppointmentCalendar
        year={year}
        month={month}
        events={events}
        calendarCopy={copy.calendar}
        copy={copy.personalCalendar}
        saveLabels={{ save: copy.save, saving: copy.saving }}
        prevHref={`/admin/moj-kalendarz?month=${formatMonthParam(prev.year, prev.month)}`}
        nextHref={`/admin/moj-kalendarz?month=${formatMonthParam(next.year, next.month)}`}
        saveAction={adminSavePersonalCalendarEventAction}
        deleteAction={adminDeletePersonalCalendarEventAction}
      />
    </PanelSection>
  );
}
