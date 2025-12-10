"use client";
import React from 'react';
import { useProfileStore } from '@/lib/yullfit/store';
import { addDays, toIsoDate } from '@/lib/yullfit/utils';
import { useI18n } from '@/lib/i18n';

export default function DayPicker() {
  const { t } = useI18n();
  const selectedDate = useProfileStore((s) => s.selectedDate);
  const setSelectedDate = useProfileStore((s) => s.setSelectedDate);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => setSelectedDate(e.target.value);

  const jump = (delta: number) => {
    const next = toIsoDate(addDays(new Date(selectedDate), delta));
    setSelectedDate(next);
  };

  const setToday = () => setSelectedDate(toIsoDate(new Date()));
  const setYesterday = () => setSelectedDate(toIsoDate(addDays(new Date(), -1)));

  return (
    <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-2 text-white/80 backdrop-blur-md">
      <input
        aria-label={`${t('ui_day')} picker`}
        className="rounded-xl border border-white/10 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-white/40"
        type="date"
        value={selectedDate}
        onChange={onChange}
      />
      <button
        onClick={setToday}
        className="rounded-xl px-3 py-2 text-sm text-white/80 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
      >
        {t('ui_today')}
      </button>
      <button
        onClick={setYesterday}
        className="rounded-xl px-3 py-2 text-sm text-white/80 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
      >
        {t('ui_yesterday')}
      </button>
      <button
        onClick={() => jump(-7)}
        className="rounded-xl px-3 py-2 text-sm text-white/80 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
        aria-label="Previous 7 days"
      >
        {t('ui_minus7')}
      </button>
      <button
        onClick={() => jump(+7)}
        className="rounded-xl px-3 py-2 text-sm text-white/80 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
        aria-label="Next 7 days"
      >
        {t('ui_plus7')}
      </button>
    </div>
  );
}


