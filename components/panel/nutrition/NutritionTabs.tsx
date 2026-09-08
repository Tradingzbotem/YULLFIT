import type { LandingCopy } from '@/lib/landing-copy';

type Copy = LandingCopy['panel']['calorieTable'];

export type NutritionModuleTab = 'day' | 'products' | 'recipes' | 'history';

const TABS: Array<{ id: NutritionModuleTab; labelKey: 'tabDay' | 'tabProducts' | 'tabRecipes' | 'tabHistory' }> = [
  { id: 'day', labelKey: 'tabDay' },
  { id: 'products', labelKey: 'tabProducts' },
  { id: 'recipes', labelKey: 'tabRecipes' },
  { id: 'history', labelKey: 'tabHistory' },
];

export default function NutritionTabs({
  copy,
  tab,
  onChange,
}: {
  copy: Copy;
  tab: NutritionModuleTab;
  onChange: (tab: NutritionModuleTab) => void;
}) {
  return (
    <nav className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5" aria-label={copy.tabDay}>
      {TABS.map((item) => {
        const active = tab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={`shrink-0 rounded-full border px-3.5 py-2 text-[0.8125rem] font-semibold ${
              active
                ? 'border-[rgba(63,66,62,0.9)] bg-[rgba(63,66,62,0.92)] text-white'
                : 'border-[rgba(55,58,54,0.16)] bg-white/70 text-[#2f312f]'
            }`}
          >
            {copy[item.labelKey]}
          </button>
        );
      })}
    </nav>
  );
}
