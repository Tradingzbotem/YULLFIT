import { getLandingCopy } from '@/lib/landing-copy';
import { parseLandingLang } from '@/lib/landing-locale';
import PanelSection from '@/components/panel/PanelSection';
import CalorieTable from '@/components/panel/CalorieTable';

export default async function CaloriesPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const sp = await searchParams;
  const lang = parseLandingLang(sp.lang);
  const c = getLandingCopy(lang).panel;

  return (
    <PanelSection title={c.tiles.calories.title} hint={c.calorieHint}>
      <CalorieTable copy={c.calorieTable} lang={lang} />
    </PanelSection>
  );
}
