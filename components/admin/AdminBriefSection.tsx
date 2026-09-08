import type { ClientBrief } from '@/lib/schemas/konto';
import PanelSection from '@/components/panel/PanelSection';

export default function AdminBriefSection({
  brief,
  copy,
}: {
  brief: ClientBrief | null;
  copy: {
    goalsLabel: string;
    restrictionsLabel: string;
  };
}) {
  const hasContent = Boolean(brief && (brief.goals || brief.restrictions));

  return (
    <PanelSection
      title="Cele i zastrzeżenia"
      hint="To samo, co klientka wpisała w karcie wymiarów."
    >
      {!hasContent ? (
        <p className="text-[0.9375rem] leading-relaxed text-[#4a4e4a]">
          Klientka nie uzupełniła jeszcze celów ani zastrzeżeń.
        </p>
      ) : (
        <>
          {brief?.goals ? (
            <div className="mb-4">
              <p className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                {copy.goalsLabel}
              </p>
              <p className="mt-2 whitespace-pre-wrap text-[0.9375rem] leading-relaxed text-[#2f312f]">
                {brief.goals}
              </p>
            </div>
          ) : null}
          {brief?.restrictions ? (
            <div>
              <p className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
                {copy.restrictionsLabel}
              </p>
              <p className="mt-2 whitespace-pre-wrap text-[0.9375rem] leading-relaxed text-[#2f312f]">
                {brief.restrictions}
              </p>
            </div>
          ) : null}
        </>
      )}
    </PanelSection>
  );
}
