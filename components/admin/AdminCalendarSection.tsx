import type { LandingCopy } from '@/lib/landing-copy';
import { formatMonthParam, shiftMonth, type CalendarEventView } from '@/lib/calendar';
import PanelSection from '@/components/panel/PanelSection';
import MonthCalendar from '@/components/panel/MonthCalendar';
import {
  adminDeleteCalendarEventAction,
  adminSaveCalendarEventAction,
} from '@/lib/admin/actions';

export default function AdminCalendarSection({
  clientEmail,
  year,
  month,
  events,
  copy,
}: {
  clientEmail: string;
  year: number;
  month: number;
  events: CalendarEventView[];
  copy: LandingCopy['panel'];
}) {
  const prev = shiftMonth(year, month, -1);
  const next = shiftMonth(year, month, 1);
  const clientQ = encodeURIComponent(clientEmail);

  return (
    <PanelSection
      title={copy.tiles.calendar.title}
      hint="Dodaj trening do kalendarza tej klientki. Ona zobaczy wpis, ale nie będzie mogła go edytować. Jej własne zapisy zostają tylko do podglądu."
    >
      <MonthCalendar
        year={year}
        month={month}
        events={events}
        copy={copy.calendar}
        saveLabels={{ save: copy.save, saving: copy.saving }}
        mode="admin"
        extraFields={{ clientEmail }}
        prevHref={`/admin/kalendarz?client=${clientQ}&month=${formatMonthParam(prev.year, prev.month)}`}
        nextHref={`/admin/kalendarz?client=${clientQ}&month=${formatMonthParam(next.year, next.month)}`}
        saveAction={adminSaveCalendarEventAction}
        deleteAction={adminDeleteCalendarEventAction}
      />
    </PanelSection>
  );
}
