import { formatMacro } from '@/lib/foods/catalog';
import { FOOD_MICRO_META, FOOD_MICRO_MINERALS, FOOD_MICRO_VITAMINS } from '@/lib/foods/micros';
import type { FoodMicros } from '@/lib/foods/types';
import type { LandingCopy } from '@/lib/landing-copy';

type Copy = LandingCopy['panel']['calorieTable'];

function MicroTiles({
  copy,
  keys,
  micros,
  highlight,
}: {
  copy: Copy;
  keys: Array<keyof FoodMicros>;
  micros: Partial<FoodMicros>;
  highlight?: boolean;
}) {
  return (
    <dl className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
      {keys.map((key) => {
        const meta = FOOD_MICRO_META[key];
        const value = micros[key];
        return (
          <div
            key={key}
            className={`rounded-[14px] border px-3 py-2.5 ${
              highlight
                ? 'border-[rgba(63,66,62,0.28)] bg-[rgba(63,66,62,0.08)]'
                : 'border-[rgba(55,58,54,0.12)] bg-white/55'
            }`}
          >
            <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">
              {copy[key]}
            </dt>
            <dd className="mt-1 text-[1.05rem] font-semibold tracking-tight text-[#2f312f]">
              {formatMacro(typeof value === 'number' ? value : 0, meta.digits)}
              <span className="ml-1 text-[0.7rem] font-medium text-[#5a6458]">{meta.unit}</span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

export default function MicroGrid({
  copy,
  micros,
  highlight,
}: {
  copy: Copy;
  micros: Partial<FoodMicros>;
  highlight?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div>
        <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">{copy.minerals}</p>
        <MicroTiles copy={copy} keys={FOOD_MICRO_MINERALS} micros={micros} highlight={highlight} />
      </div>
      <div>
        <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">{copy.vitamins}</p>
        <MicroTiles copy={copy} keys={FOOD_MICRO_VITAMINS} micros={micros} highlight={highlight} />
      </div>
    </div>
  );
}
