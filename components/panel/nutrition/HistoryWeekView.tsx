import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatMacro } from '@/lib/foods/catalog';
import { emptyMacros } from '@/lib/foods/diary';
import type { FoodMacros } from '@/lib/foods/types';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import { formatWeekRange, localeFor } from './date-format';

type Copy = LandingCopy['panel']['calorieTable'];

export default function HistoryWeekView({
  copy,
  lang,
  from,
  to,
  date,
  series,
  onSelectDate,
  onPrevWeek,
  onNextWeek,
}: {
  copy: Copy;
  lang: LandingLang;
  from: string;
  to: string;
  date: string;
  series: Array<{ date: string; totals: FoodMacros }>;
  onSelectDate: (date: string) => void;
  onPrevWeek: () => void;
  onNextWeek: () => void;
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
  const maxCalories = Math.max(1, ...series.map((item) => item.totals.calories));
  const avg = (value: number) => (loggedDays ? value / loggedDays : 0);

  return (
    <div className="rounded-[18px] border border-[rgba(55,58,54,0.12)] bg-white/45 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#5a6458]">{copy.historyWeek}</p>
          <p className="mt-1 text-[1.05rem] font-semibold capitalize text-[#2f312f]">{formatWeekRange(from, to, lang)}</p>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={onPrevWeek}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70"
            aria-label={copy.prevWeek}
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            onClick={onNextWeek}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70"
            aria-label={copy.nextWeek}
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>
      </div>

      <div className="mt-4 hidden grid-cols-7 gap-1.5 sm:grid">
        {series.map((item) => {
          const height = Math.max(6, Math.round((item.totals.calories / maxCalories) * 72));
          const selected = item.date === date;
          return (
            <button
              key={item.date}
              type="button"
              onClick={() => onSelectDate(item.date)}
              className={`flex flex-col items-center rounded-[14px] border px-1 py-2 ${
                selected
                  ? 'border-[rgba(63,66,62,0.9)] bg-[rgba(63,66,62,0.08)]'
                  : 'border-[rgba(55,58,54,0.12)] bg-white/50'
              }`}
            >
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.06em] text-[#5a6458]">
                {new Date(`${item.date}T12:00:00`).toLocaleDateString(localeFor(lang), { weekday: 'short' })}
              </span>
              <span className="mt-1 text-[0.75rem] font-semibold text-[#2f312f]">{item.date.slice(8)}</span>
              <span className="mt-2 flex h-[72px] w-full items-end justify-center">
                <span className="w-3 rounded-full bg-[rgba(63,66,62,0.72)]" style={{ height }} aria-hidden />
              </span>
              <span className="mt-1 text-[0.65rem] font-semibold text-[#4a4e4a]">
                {item.totals.calories ? formatMacro(item.totals.calories, 0) : '—'}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:hidden">
        {series.map((item) => {
          const selected = item.date === date;
          return (
            <button
              key={item.date}
              type="button"
              onClick={() => onSelectDate(item.date)}
              className={`flex items-center justify-between rounded-[14px] border px-3 py-2.5 text-left ${
                selected
                  ? 'border-[rgba(63,66,62,0.9)] bg-[rgba(63,66,62,0.08)]'
                  : 'border-[rgba(55,58,54,0.12)] bg-white/50'
              }`}
            >
              <span className="text-[0.85rem] font-semibold text-[#2f312f]">
                {new Date(`${item.date}T12:00:00`).toLocaleDateString(localeFor(lang), { weekday: 'short' })}
                {' '}
                {item.date.slice(8)}
              </span>
              <span className="text-[0.85rem] font-semibold text-[#4a4e4a]">
                {item.totals.calories ? `${formatMacro(item.totals.calories, 0)} kcal` : '—'}
              </span>
            </button>
          );
        })}
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="rounded-[14px] border border-[rgba(55,58,54,0.12)] bg-white/55 px-3 py-2.5">
          <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">{copy.avgCalories}</dt>
          <dd className="mt-1 text-[0.95rem] font-semibold text-[#2f312f]">{formatMacro(avg(totals.calories), 0)} kcal</dd>
        </div>
        <div className="rounded-[14px] border border-[rgba(55,58,54,0.12)] bg-white/55 px-3 py-2.5">
          <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">{copy.avgProtein}</dt>
          <dd className="mt-1 text-[0.95rem] font-semibold text-[#2f312f]">{formatMacro(avg(totals.protein))} g</dd>
        </div>
        <div className="rounded-[14px] border border-[rgba(55,58,54,0.12)] bg-white/55 px-3 py-2.5">
          <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">{copy.avgCarbs}</dt>
          <dd className="mt-1 text-[0.95rem] font-semibold text-[#2f312f]">{formatMacro(avg(totals.carbs))} g</dd>
        </div>
        <div className="rounded-[14px] border border-[rgba(55,58,54,0.12)] bg-white/55 px-3 py-2.5">
          <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">{copy.avgFat}</dt>
          <dd className="mt-1 text-[0.95rem] font-semibold text-[#2f312f]">{formatMacro(avg(totals.fat))} g</dd>
        </div>
      </dl>

      {loggedDays === 0 ? <p className="mt-3 text-[0.85rem] text-[#5a6458]">{copy.noHistory}</p> : null}
    </div>
  );
}
