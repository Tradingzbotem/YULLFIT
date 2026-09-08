'use client';

import { useEffect, useMemo, useState } from 'react';
import { formatMonthParam, monthBounds, shiftDate, shiftMonth, todayLocal, weekBounds } from '@/lib/calendar';
import { emptyMacros, type NutritionDayView } from '@/lib/foods/diary';
import type { DiaryMeals, FoodMacros, FoodMicros, FoodUnit, MealSlotId } from '@/lib/foods/types';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import type { NutritionGoals } from './DaySummary';
import { daysInRange } from './date-format';
import HistoryDayView from './HistoryDayView';
import HistoryMonthView from './HistoryMonthView';
import HistoryWeekView from './HistoryWeekView';

type Copy = LandingCopy['panel']['calorieTable'];

export type HistoryRange = 'day' | 'week' | 'month';

const RANGES: Array<{ id: HistoryRange; labelKey: 'historyDay' | 'historyWeek' | 'historyMonth' }> = [
  { id: 'day', labelKey: 'historyDay' },
  { id: 'week', labelKey: 'historyWeek' },
  { id: 'month', labelKey: 'historyMonth' },
];

export default function HistoryView({
  copy,
  lang,
  date,
  meals,
  totals,
  micros,
  goals,
  loadState,
  saveState,
  readOnly,
  lockMessage,
  refreshKey,
  range,
  onRangeChange,
  onSelectDate,
  onAddProduct,
  onAmountChange,
  onRemove,
}: {
  copy: Copy;
  lang: LandingLang;
  date: string;
  meals: DiaryMeals;
  totals: FoodMacros;
  micros: Partial<FoodMicros>;
  goals: NutritionGoals;
  loadState: 'loading' | 'ready' | 'error';
  saveState: 'idle' | 'saving' | 'saved' | 'error';
  readOnly: boolean;
  lockMessage?: string;
  refreshKey: number;
  range: HistoryRange;
  onRangeChange: (range: HistoryRange) => void;
  onSelectDate: (date: string) => void;
  onAddProduct?: (slotId: MealSlotId) => void;
  onAmountChange: (slotId: MealSlotId, key: string, amount: number, unit: FoodUnit) => void;
  onRemove: (slotId: MealSlotId, key: string) => void;
}) {
  const [days, setDays] = useState<NutritionDayView[]>([]);
  const [year, month] = date.split('-').map(Number);
  const week = weekBounds(date);
  const monthRange = monthBounds(year, month);

  useEffect(() => {
    const from = week.from < monthRange.from ? week.from : monthRange.from;
    const to = week.to > monthRange.to ? week.to : monthRange.to;
    let cancelled = false;

    fetch(`/api/foods?from=${from}&to=${to}`)
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        setDays(Array.isArray(data.days) ? data.days : []);
      })
      .catch(() => {
        if (!cancelled) setDays([]);
      });

    return () => {
      cancelled = true;
    };
  }, [week.from, week.to, monthRange.from, monthRange.to, refreshKey]);

  const byDate = useMemo(() => {
    const map = new Map<string, NutritionDayView>();
    for (const day of days) map.set(day.date, day);
    return map;
  }, [days]);

  const weekSeries = daysInRange(week.from, week.to).map((item) => ({
    date: item,
    totals: byDate.get(item)?.totals ?? emptyMacros(),
  }));
  const monthSeries = daysInRange(monthRange.from, monthRange.to).map((item) => ({
    date: item,
    totals: byDate.get(item)?.totals ?? emptyMacros(),
  }));

  function changeMonth(delta: number) {
    const next = shiftMonth(year, month, delta);
    const day = Number(date.slice(8, 10));
    const last = new Date(next.year, next.month, 0).getDate();
    onSelectDate(`${formatMonthParam(next.year, next.month)}-${String(Math.min(day, last)).padStart(2, '0')}`);
  }

  function openDay(next: string) {
    onSelectDate(next);
    onRangeChange('day');
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1">
        {RANGES.map((item) => {
          const active = range === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onRangeChange(item.id)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[0.78rem] font-semibold ${
                active
                  ? 'border-[rgba(63,66,62,0.9)] bg-[rgba(63,66,62,0.92)] text-white'
                  : 'border-[rgba(55,58,54,0.16)] bg-white/70 text-[#2f312f]'
              }`}
            >
              {copy[item.labelKey]}
            </button>
          );
        })}
      </div>

      {range === 'day' ? (
        <HistoryDayView
          copy={copy}
          lang={lang}
          date={date}
          meals={meals}
          totals={totals}
          micros={micros}
          goals={goals}
          loadState={loadState}
          saveState={saveState}
          readOnly={readOnly}
          lockMessage={lockMessage}
          onPrev={() => onSelectDate(shiftDate(date, -1))}
          onNext={() => onSelectDate(shiftDate(date, 1))}
          onToday={() => onSelectDate(todayLocal())}
          onDateChange={onSelectDate}
          onAddProduct={onAddProduct}
          onAmountChange={onAmountChange}
          onRemove={onRemove}
        />
      ) : null}

      {range === 'week' ? (
        <HistoryWeekView
          copy={copy}
          lang={lang}
          from={week.from}
          to={week.to}
          date={date}
          series={weekSeries}
          onSelectDate={openDay}
          onPrevWeek={() => onSelectDate(shiftDate(date, -7))}
          onNextWeek={() => onSelectDate(shiftDate(date, 7))}
        />
      ) : null}

      {range === 'month' ? (
        <HistoryMonthView
          copy={copy}
          lang={lang}
          date={date}
          year={year}
          month={month}
          series={monthSeries}
          onSelectDate={openDay}
          onPrevMonth={() => changeMonth(-1)}
          onNextMonth={() => changeMonth(1)}
        />
      ) : null}
    </div>
  );
}
