'use client';

import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import NutritionDiary from './nutrition/NutritionDiary';

type Copy = LandingCopy['panel']['calorieTable'];

export default function CalorieTable({ copy, lang }: { copy: Copy; lang: LandingLang }) {
  return <NutritionDiary copy={copy} lang={lang} />;
}
