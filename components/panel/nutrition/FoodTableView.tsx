import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import type { FoodProduct, MealSlotId } from '@/lib/foods/types';
import FoodSearch from './FoodSearch';

type Copy = LandingCopy['panel']['calorieTable'];

export default function FoodTableView({
  copy,
  lang,
  selectedId,
  addContext,
  canAdd,
  onSelect,
  onGoToday,
}: {
  copy: Copy;
  lang: LandingLang;
  selectedId?: string;
  addContext: MealSlotId | null;
  canAdd: boolean;
  onSelect: (product: FoodProduct) => void;
  onGoToday: () => void;
}) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h3 className="text-[1.15rem] font-semibold tracking-tight text-[#2f312f]">{copy.productsTitle}</h3>
        {addContext ? (
          <p className="mt-1 text-[0.85rem] text-[#5a6458]">
            {copy.addingTo}: <span className="font-semibold text-[#2f312f]">{copy.meals[addContext]}</span>
          </p>
        ) : null}
      </div>

      {canAdd ? null : (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[rgba(55,58,54,0.12)] bg-[rgba(63,66,62,0.06)] px-3.5 py-2.5">
          <p className="text-[0.85rem] text-[#4a4e4a]">{copy.dayClosed}</p>
          <button
            type="button"
            onClick={onGoToday}
            className="rounded-full border border-[rgba(55,58,54,0.16)] bg-white/80 px-3 py-1.5 text-[0.78rem] font-semibold text-[#2f312f]"
          >
            {copy.goToToday}
          </button>
        </div>
      )}

      <FoodSearch copy={copy} lang={lang} selectedId={selectedId} onSelect={onSelect} />
    </div>
  );
}
