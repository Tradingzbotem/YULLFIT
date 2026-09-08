import { formatMacro } from '@/lib/foods/catalog';
import type { FoodMacros, FoodMicros } from '@/lib/foods/types';
import type { LandingCopy } from '@/lib/landing-copy';
import MicroDetails from './MicroDetails';

type Copy = LandingCopy['panel']['calorieTable'];

export type NutritionGoals = {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
};

export type MacroRangeStatus = 'low' | 'ok' | 'high';

const MACRO_STATUS_KEYS = new Set(['protein', 'carbs', 'fat']);

const MACRO_STATUS_STYLES: Record<
  MacroRangeStatus,
  { card: string; bar: string; badge: string }
> = {
  low: {
    card: 'border-[rgba(168,132,52,0.28)] bg-[rgba(196,154,62,0.12)]',
    bar: 'bg-[rgba(168,132,52,0.62)]',
    badge: 'text-[#6d5a2c]',
  },
  ok: {
    card: 'border-[rgba(86,118,86,0.28)] bg-[rgba(110,140,108,0.12)]',
    bar: 'bg-[rgba(86,118,86,0.62)]',
    badge: 'text-[#3f5340]',
  },
  high: {
    card: 'border-[rgba(156,86,82,0.26)] bg-[rgba(176,96,92,0.11)]',
    bar: 'bg-[rgba(156,86,82,0.58)]',
    badge: 'text-[#6b4240]',
  },
};

export function getMacroRangeStatus(eaten: number, goal: number): MacroRangeStatus | null {
  if (!Number.isFinite(goal) || goal <= 0 || !Number.isFinite(eaten)) return null;
  const ratio = eaten / goal;
  if (ratio < 0.9) return 'low';
  if (ratio <= 1.1) return 'ok';
  return 'high';
}

function ProgressBar({
  value,
  goal,
  barClassName,
}: {
  value: number;
  goal: number;
  barClassName: string;
}) {
  const ratio = goal > 0 ? Math.min(Math.max(value, 0) / goal, 1) : 0;
  return (
    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[rgba(55,58,54,0.12)]" aria-hidden>
      <div className={`h-full rounded-full ${barClassName}`} style={{ width: `${ratio * 100}%` }} />
    </div>
  );
}

export default function DaySummary({
  copy,
  totals,
  micros,
  goals,
}: {
  copy: Copy;
  totals: FoodMacros;
  micros: Partial<FoodMicros>;
  goals: NutritionGoals;
}) {
  const items = [
    { key: 'calories', label: copy.kcal, eaten: totals.calories, goal: goals.calories, unit: 'kcal', digits: 0 as const },
    { key: 'protein', label: copy.protein, eaten: totals.protein, goal: goals.protein, unit: 'g', digits: 1 as const },
    { key: 'carbs', label: copy.carbs, eaten: totals.carbs, goal: goals.carbs, unit: 'g', digits: 1 as const },
    { key: 'fat', label: copy.fat, eaten: totals.fat, goal: goals.fat, unit: 'g', digits: 1 as const },
    { key: 'fiber', label: copy.fiber, eaten: totals.fiber, goal: goals.fiber, unit: 'g', digits: 1 as const },
  ];

  const statusLabel = {
    low: copy.macroBelowTarget,
    ok: copy.macroInRange,
    high: copy.macroAboveTarget,
  };

  return (
    <div>
      <p className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
        {copy.daySummary}
      </p>
      <p className="mt-1 text-[0.8125rem] text-[#5a6458]">{copy.eatenOfGoal}</p>
      <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {items.map((item) => {
          const status = MACRO_STATUS_KEYS.has(item.key)
            ? getMacroRangeStatus(item.eaten, item.goal)
            : null;
          const styles = status ? MACRO_STATUS_STYLES[status] : null;
          const cardClass = styles
            ? styles.card
            : item.key === 'calories'
              ? 'border-[rgba(63,66,62,0.28)] bg-[rgba(63,66,62,0.08)]'
              : 'border-[rgba(55,58,54,0.12)] bg-white/55';

          return (
            <div key={item.key} className={`min-w-0 rounded-[14px] border px-3 py-2.5 ${cardClass}`}>
              <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">
                {item.label}
              </dt>
              <dd className="mt-1 text-[1.05rem] font-semibold tracking-tight text-[#2f312f]">
                {formatMacro(item.eaten, item.digits)}
                <span className="font-medium text-[#5a6458]"> / {formatMacro(item.goal, 0)}</span>
                <span className="ml-1 text-[0.7rem] font-medium text-[#5a6458]">{item.unit}</span>
              </dd>
              <ProgressBar
                value={item.eaten}
                goal={item.goal}
                barClassName={styles?.bar ?? 'bg-[rgba(63,66,62,0.72)]'}
              />
              {status && styles ? (
                <p className={`mt-1.5 text-[0.62rem] font-medium leading-tight ${styles.badge}`}>
                  {statusLabel[status]}
                </p>
              ) : null}
            </div>
          );
        })}
      </dl>
      <div className="mt-3">
        <MicroDetails copy={copy} micros={micros} caption={copy.microsDayHint} />
      </div>
    </div>
  );
}
