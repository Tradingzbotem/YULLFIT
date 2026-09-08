import Image from 'next/image';
import type { LandingCopy } from '@/lib/landing-copy';
import {
  comparisonCard,
  formatBodyCardDate,
  formatDelta,
  MEASURE_FIELDS,
  PHOTO_FIELDS,
  photoUrlFromCard,
  type BodyCardListItem,
} from '@/lib/panel-card';
import PanelSection from '@/components/panel/PanelSection';

function val(n?: number) {
  return typeof n === 'number' ? String(n) : '—';
}

export default function AdminBodyCardReadonly({
  copy,
  cards,
  variant,
}: {
  copy: LandingCopy['panel'];
  cards: BodyCardListItem[];
  variant: 'measures' | 'photos';
}) {
  if (variant === 'photos') {
    return (
      <PanelSection title="Zdjęcia od klientek" hint="Ujęcia z kolejnych kart wymiarów — najnowsze na górze.">
        {cards.length === 0 ? (
          <p className="text-[0.9375rem] leading-relaxed text-[#4a4e4a]">{copy.empty}</p>
        ) : (
          <div className="flex flex-col gap-8">
            {cards.map((item) => (
              <article key={item.id}>
                <h3 className="mb-3 text-[0.9375rem] font-semibold text-[#2f312f]">
                  {formatBodyCardDate(item.card.date)}
                  {item.card.name ? ` · ${item.card.name}` : ''}
                </h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {PHOTO_FIELDS.map((photo) => {
                    const url = photoUrlFromCard(item.card.photos, photo.key);
                    return (
                      <div
                        key={photo.key}
                        className="overflow-hidden rounded-[16px] border border-[rgba(55,58,54,0.12)] bg-[rgba(235,235,232,0.92)]"
                      >
                        <div className="relative aspect-[3/4] w-full">
                          {url ? (
                            <Image src={url} alt={copy[photo.copyKey]} fill className="object-cover" sizes="220px" unoptimized />
                          ) : (
                            <div className="flex h-full items-center justify-center px-3 text-center text-[0.75rem] text-[#5a6458]">
                              Brak zdjęcia
                            </div>
                          )}
                        </div>
                        <p className="border-t border-[rgba(55,58,54,0.12)] px-3 py-2 text-center text-[0.8125rem] font-semibold text-[#2f312f]">
                          {copy[photo.copyKey]}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        )}
      </PanelSection>
    );
  }

  if (cards.length === 0) {
    return (
      <PanelSection title="Tabele wymiarów" hint="Klientka jeszcze nie uzupełniła karty wymiarów.">
        <p className="text-[0.9375rem] leading-relaxed text-[#4a4e4a]">{copy.empty}</p>
      </PanelSection>
    );
  }

  return (
    <PanelSection title="Tabele wymiarów" hint="Historia kart wymiarów — najnowsze na górze. Kolumna zmiany odnosi się do poprzedniej karty.">
      <div className="flex flex-col gap-8">
        {cards.map((item, index) => {
          const previous = comparisonCard(cards, item.id);
          return (
            <article key={item.id} className="rounded-[20px] border border-[rgba(55,58,54,0.12)] bg-[rgba(235,235,232,0.45)] p-4 sm:p-5">
              <div className="mb-4 grid gap-3 sm:grid-cols-2 text-[0.875rem] text-[#2f312f]">
                <div>
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">{copy.name}</p>
                  <p className="mt-1 font-medium">{item.card.name || '—'}</p>
                </div>
                <div>
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">{copy.date}</p>
                  <p className="mt-1 font-medium">{formatBodyCardDate(item.card.date)}</p>
                </div>
              </div>

              <div className="-mx-1 overflow-x-auto px-1">
                <table className="landing-panel-table">
                  <thead>
                    <tr>
                      <th>{copy.measureCol}</th>
                      <th>{copy.valueCol}</th>
                      <th>{copy.changeCol}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MEASURE_FIELDS.map((field) => (
                      <tr key={field.key}>
                        <th scope="row">{copy.rows[field.copyKey]}</th>
                        <td>{val(item.card.measures?.[field.key])}</td>
                        <td className="whitespace-nowrap text-[#5a6458]">
                          {index === cards.length - 1
                            ? '—'
                            : formatDelta(previous?.measures?.[field.key], item.card.measures?.[field.key])}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          );
        })}
      </div>
    </PanelSection>
  );
}
