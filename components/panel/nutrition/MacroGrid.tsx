import { formatMacro } from '@/lib/foods/catalog';
import type { LandingCopy } from '@/lib/landing-copy';

type Copy = LandingCopy['panel']['calorieTable'];

export default function MacroGrid({
  copy,
  calories,
  protein,
  carbs,
  fat,
  sugar,
  fiber,
  highlight,
}: {
  copy: Copy;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  sugar: number;
  fiber?: number;
  highlight?: boolean;
}) {
  const items = [
    { label: copy.kcal, value: formatMacro(calories, 0), unit: 'kcal' },
    { label: copy.protein, value: formatMacro(protein), unit: 'g' },
    { label: copy.carbs, value: formatMacro(carbs), unit: 'g' },
    { label: copy.fat, value: formatMacro(fat), unit: 'g' },
    { label: copy.sugar, value: formatMacro(sugar), unit: 'g' },
    { label: copy.fiber, value: formatMacro(fiber ?? 0), unit: 'g' },
  ];

  return (
    <dl className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
      {items.map((item) => (
        <div
          key={item.label}
          className={`rounded-[14px] border px-3 py-2.5 ${
            highlight
              ? 'border-[rgba(63,66,62,0.28)] bg-[rgba(63,66,62,0.08)]'
              : 'border-[rgba(55,58,54,0.12)] bg-white/55'
          }`}
        >
          <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">
            {item.label}
          </dt>
          <dd className="mt-1 text-[1.05rem] font-semibold tracking-tight text-[#2f312f]">
            {item.value}
            <span className="ml-1 text-[0.7rem] font-medium text-[#5a6458]">{item.unit}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
