import { getLandingCopy } from '@/lib/landing-copy';
import { parseLandingLang } from '@/lib/landing-locale';
import PanelSection from '@/components/panel/PanelSection';
import BodyCardForm from '@/components/panel/BodyCardForm';
import ClientBriefSection from '@/components/panel/ClientBriefSection';
import { getBodyCards, getClientBrief, getClientHealthConsent } from '@/app/(site)/konto/actions';

export default async function MeasurementsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const sp = await searchParams;
  const lang = parseLandingLang(sp.lang);
  const copy = getLandingCopy(lang).panel;
  const [{ name, cards }, brief, healthConsent] = await Promise.all([
    getBodyCards(),
    getClientBrief(),
    getClientHealthConsent(),
  ]);

  return (
    <PanelSection title={copy.tiles.card.title} hint={copy.cardHint}>
      <div className="flex flex-col gap-8">
        <ClientBriefSection
          copy={copy}
          brief={brief}
          lang={lang}
          healthConsentGranted={healthConsent.granted}
        />
        <BodyCardForm copy={copy} lang={lang} name={name} cards={cards} />
      </div>
    </PanelSection>
  );
}
