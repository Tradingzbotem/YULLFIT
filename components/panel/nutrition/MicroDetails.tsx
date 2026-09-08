import { ChevronDown } from 'lucide-react';
import type { FoodMicros } from '@/lib/foods/types';
import type { LandingCopy } from '@/lib/landing-copy';
import MicroGrid from './MicroGrid';

type Copy = LandingCopy['panel']['calorieTable'];

export default function MicroDetails({
  copy,
  micros,
  highlight,
  caption,
}: {
  copy: Copy;
  micros: Partial<FoodMicros>;
  highlight?: boolean;
  caption?: string;
}) {
  return (
    <details className="group calorie-micro-details rounded-[16px] border border-[rgba(55,58,54,0.12)] bg-white/40">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-[16px] px-3 py-2.5 text-left [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block text-[0.78rem] font-semibold text-[#2f312f]">{copy.microsTitle}</span>
          <span className="mt-0.5 block text-[0.72rem] text-[#5a6458]">{caption || copy.microsHint}</span>
        </span>
        <ChevronDown
          className="h-4 w-4 shrink-0 text-[#5a6458] transition-transform duration-200 group-open:rotate-180"
          strokeWidth={1.8}
          aria-hidden
        />
      </summary>
      <div className="border-t border-[rgba(55,58,54,0.1)] px-3 pb-3 pt-3">
        <MicroGrid copy={copy} micros={micros} highlight={highlight} />
      </div>
    </details>
  );
}
