import { ChevronLeft, ChevronRight } from 'lucide-react';
import { buildMonthCells, todayLocal } from '@/lib/calendar';
import { formatMacro } from '@/lib/foods/catalog';
import { emptyMacros } from '@/lib/foods/diary';
import type { FoodMacros } from '@/lib/foods/types';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import { localeFor, weekdayLabels } from './date-format';

type Copy = LandingCopy['panel']['calorieTable'];

export default function HistoryMonthView({
  copy,
  lang,
  date,
  year,
  month,
  series,
  onSelectDate,
  onPrevMonth,
  onNextMonth,
}: {
  copy: Copy;
  lang: LandingLang;
  date: string;
  year: number;
  month: number;
  series: Array<{ date: string; totals: FoodMacros }>;
  onSelectDate: (date: string) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}) {
  const totals = series.reduce(
    (acc, item) => ({
      grams: acc.grams + item.totals.grams,
      calories: acc.calories + item.totals.calories,
      protein: acc.protein + item.totals.protein,
      carbs: acc.carbs + item.totals.carbs,
      fat: acc.fat + item.totals.fat,
      sugar: acc.sugar + item.totals.sugar,
      fiber: acc.fiber + item.totals.fiber,
    }),
    emptyMacros(),
  );
  const loggedDays = series.filter((item) => item.totals.calories > 0).length;
  const daysInMonth = series.length;
  const maxCalories = Math.max(1, ...series.map((item) => item.totals.calories));
  const avg = (value: number) => (loggedDays ? value / loggedDays : 0);
  const cells = buildMonthCells(year, month);
  const weekdays = weekdayLabels(lang);
  const today = todayLocal();

  return (
    <div className="rounded-[18px] border border-[rgba(55,58,54,0.12)] bg-white/45 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#5a6458]">{copy.historyMonth}</p>
          <p className="mt-1 text-[1.05rem] font-semibold capitalize text-[#2f312f]">
            {new Date(`${date}T12:00:00`).toLocaleDateString(localeFor(lang), { month: 'long', year: 'numeric' })}
          </p>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={onPrevMonth}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70"
            aria-label={copy.prevDay}
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            onClick={onNextMonth}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70"
            aria-label={copy.nextDay}
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="rounded-[14px] border border-[rgba(55,58,54,0.12)] bg-white/55 px-3 py-2.5">
          <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">{copy.avgCalories}</dt>
          <dd className="mt-1 text-[0.95rem] font-semibold text-[#2f312f]">{formatMacro(avg(totals.calories), 0)} kcal</dd>
        </div>
        <div className="rounded-[14px] border border-[rgba(55,58,54,0.12)] bg-white/55 px-3 py-2.5">
          <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">{copy.avgProtein}</dt>
          <dd className="mt-1 text-[0.95rem] font-semibold text-[#2f312f]">{formatMacro(avg(totals.protein))} g</dd>
        </div>
        <div className="col-span-2 rounded-[14px] border border-[rgba(55,58,54,0.12)] bg-white/55 px-3 py-2.5 sm:col-span-2">
          <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">{copy.daysLogged}</dt>
          <dd className="mt-1 text-[0.95rem] font-semibold text-[#2f312f]">
            {loggedDays} / {daysInMonth}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex h-16 items-end gap-px rounded-[14px] border border-[rgba(55,58,54,0.12)] bg-white/40 px-2 py-2">
        {series.map((item) => {
          const height = item.totals.calories ? Math.max(8, Math.round((item.totals.calories / maxCalories) * 48)) : 3;
          const selected = item.date === date;
          return (
            <button
              key={item.date}
              type="button"
              onClick={() => onSelectDate(item.date)}
              title={`${item.date.slice(8)} · ${item.totals.calories ? `${formatMacro(item.totals.calories, 0)} kcal` : '—'}`}
              className="flex h-full min-w-0 flex-1 items-end justify-center"
            >
              <span
                className={`w-full max-w-[10px] rounded-full ${
                  selected ? 'bg-[rgba(63,66,62,0.92)]' : 'bg-[rgba(63,66,62,0.45)]'
                }`}
                style={{ height }}
              />
            </button>
          );
        })}
      </div>

      <div className="landing-calendar mt-4">
        {weekdays.map((day) => (
          <div key={day} className="landing-calendar-weekday">
            {day}
          </div>
        ))}
        {cells.map((cell, index) => {
          if (!cell.date || !cell.day) {
            return <div key={`empty-${index}`} className="landing-calendar-day landing-calendar-day--empty" />;
          }
          const calories = series.find((item) => item.date === cell.date)?.totals.calories ?? 0;
          const selected = cell.date === date;
          const isToday = cell.date === today;
          return (
            <button
              key={cell.date}
              type="button"
              onClick={() => onSelectDate(cell.date as string)}
              className={`min-h-[4.2rem] rounded-[14px] border px-2 py-1.5 text-left ${
                selected
                  ? 'border-[rgba(63,66,62,0.9)] bg-[rgba(63,66,62,0.08)]'
                  : isToday
                    ? 'border-[rgba(63,66,62,0.28)] bg-white/70'
                    : 'border-[rgba(55,58,54,0.12)] bg-white/50'
              }`}
            >
              <span className="block text-[0.8rem] font-semibold text-[#2f312f]">{cell.day}</span>
              <span className="mt-1 block text-[0.68rem] font-semibold text-[#5a6458]">
                {calories ? `${formatMacro(calories, 0)} kcal` : ''}
              </span>
            </button>
          );
        })}
      </div>

      {loggedDays === 0 ? <p className="mt-3 text-[0.85rem] text-[#5a6458]">{copy.noHistory}</p> : null}
    </div>
  );
}
