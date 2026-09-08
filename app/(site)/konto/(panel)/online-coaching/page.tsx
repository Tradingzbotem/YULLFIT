import { getLandingCopy } from '@/lib/landing-copy';
import { parseLandingLang } from '@/lib/landing-locale';
import PanelSection from '@/components/panel/PanelSection';

export default async function OnlineCoachingPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const sp = await searchParams;
  const lang = parseLandingLang(sp.lang);
  const c = getLandingCopy(lang).panel;

  return (
    <PanelSection title={c.tiles.onlineCoaching.title} hint={c.onlineCoachingHint}>
      <p className="text-[0.9375rem] leading-relaxed text-[#2f312f]">{c.onlineCoachingPlaceholder}</p>
    </PanelSection>
  );
}
