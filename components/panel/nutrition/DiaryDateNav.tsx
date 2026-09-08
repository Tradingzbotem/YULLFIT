import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import { todayLocal } from '@/lib/calendar';
import { formatDiaryDate } from './date-format';

type Copy = LandingCopy['panel']['calorieTable'];

export { formatDiaryDate };

export default function DiaryDateNav({
  copy,
  lang,
  date,
  saveState,
  onPrev,
  onNext,
  onToday,
  onDateChange,
}: {
  copy: Copy;
  lang: LandingLang;
  date: string;
  saveState: 'idle' | 'saving' | 'saved' | 'error';
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onDateChange: (date: string) => void;
}) {
  const isToday = date === todayLocal();

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          className="landing-btn-ghost inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70 text-[#2f312f]"
          aria-label={copy.prevDay}
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
        </button>
        <div>
          <p className="text-[1.05rem] font-semibold capitalize tracking-tight text-[#2f312f]">
            {formatDiaryDate(date, lang)}
          </p>
          <p className="mt-0.5 text-[0.75rem] text-[#5a6458]">
            {saveState === 'saving'
              ? copy.savingDiary
              : saveState === 'saved'
                ? copy.savedDiary
                : saveState === 'error'
                  ? copy.saveError
                  : isToday
                    ? copy.today
                    : '\u00a0'}
          </p>
        </div>
        <button
          type="button"
          onClick={onNext}
          className="landing-btn-ghost inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70 text-[#2f312f]"
          aria-label={copy.nextDay}
        >
          <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="date"
          value={date}
          onChange={(e) => {
            if (e.target.value) onDateChange(e.target.value);
          }}
          className="landing-form-input rounded-[12px] px-3 py-2 text-[0.85rem]"
          aria-label={copy.today}
        />
        {!isToday ? (
          <button
            type="button"
            onClick={onToday}
            className="rounded-full border border-[rgba(55,58,54,0.16)] bg-white/70 px-3 py-2 text-[0.78rem] font-semibold text-[#2f312f]"
          >
            {copy.today}
          </button>
        ) : null}
      </div>
    </div>
  );
}
