'use client';

import { useActionState, useEffect, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import {
  comparisonCard,
  countMeasures,
  countPhotos,
  emptyBodyCard,
  formatBodyCardDate,
  formatDelta,
  MEASURE_FIELDS,
  type BodyCardListItem,
} from '@/lib/panel-card';
import { saveBodyCardAction, type BodyCardSaveState } from '@/app/(site)/konto/actions';
import BodyCardPhotosSection from '@/components/panel/BodyCardPhotosSection';

function val(n?: number) {
  return typeof n === 'number' ? String(n) : '';
}

function todayLocal() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

const initialSaveState: BodyCardSaveState = { ok: false };

function SaveButton({ label, savingLabel }: { label: string; savingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="landing-btn-primary w-full self-stretch rounded-full px-7 py-3.5 text-sm font-semibold text-white disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:self-start"
    >
      {pending ? savingLabel : label}
    </button>
  );
}

export default function BodyCardForm({
  copy,
  lang,
  name,
  cards,
}: {
  copy: LandingCopy['panel'];
  lang: LandingLang;
  name: string;
  cards: BodyCardListItem[];
}) {
  const [state, formAction] = useActionState(saveBodyCardAction, initialSaveState);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (state.ok && state.at) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: copy.savedCard } }));
      if (!state.id || selectedId !== state.id) {
        setSelectedId(null);
      }
      router.refresh();
    }
    // selectedId is read only to decide whether this save was an edit of the open card
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.ok, state.at, state.id, copy.savedCard, router]);

  const selected = cards.find((item) => item.id === selectedId) ?? null;
  const card = selected?.card ?? emptyBodyCard(name, todayLocal());
  const previous = selected ? comparisonCard(cards, selectedId) : undefined;
  const showChange = Boolean(selected && previous);
  const uploadDate = card.date && /^\d{4}-\d{2}-\d{2}$/.test(card.date) ? card.date : todayLocal();

  return (
    <div className="flex flex-col gap-8">
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
            {copy.historyTitle}
          </p>
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="landing-btn-ghost rounded-full border px-4 py-2 text-[0.75rem] font-semibold text-[#2f312f]"
          >
            {copy.newCard}
          </button>
        </div>
        {cards.length === 0 ? (
          <p className="mt-3 text-[0.8125rem] leading-relaxed text-[#5a6458]">{copy.historyEmpty}</p>
        ) : (
          <ul className="mt-3 grid gap-2">
            {cards.map((item) => {
              const active = item.id === selectedId;
              const measures = countMeasures(item.card.measures);
              const photos = countPhotos(item.card.photos);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-[16px] border px-4 py-3 text-left transition ${
                      active
                        ? 'border-[rgba(63,66,62,0.35)] bg-[rgba(235,235,232,0.95)]'
                        : 'border-[rgba(55,58,54,0.12)] bg-[rgba(235,235,232,0.55)] hover:border-[rgba(55,58,54,0.22)]'
                    }`}
                  >
                    <span className="text-[0.875rem] font-semibold text-[#2f312f]">
                      {formatBodyCardDate(item.card.date, lang)}
                    </span>
                    <span className="text-[0.75rem] text-[#5a6458]">
                      {measures} {copy.historyMeasures} · {photos} {copy.historyPhotos}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {selected ? (
        <p className="rounded-[16px] border border-[rgba(63,66,62,0.16)] bg-[rgba(235,235,232,0.72)] px-4 py-3 text-[0.8125rem] leading-relaxed text-[#4a4e4a]">
          {copy.editingHint}
        </p>
      ) : null}

      <form
        key={`${selectedId ?? 'new'}-${state.at ?? 0}`}
        action={formAction}
        className="flex flex-col gap-8"
      >
        <input type="hidden" name="entryId" value={selectedId ?? ''} />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="card-name" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
              {copy.name}
            </label>
            <input
              id="card-name"
              name="name"
              defaultValue={card.name ?? name}
              className="landing-form-input mt-2 w-full rounded-[16px] px-4 py-3 text-[0.9375rem]"
            />
          </div>
          <div>
            <label htmlFor="card-date" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
              {copy.date}
            </label>
            <input
              id="card-date"
              name="date"
              type="date"
              defaultValue={card.date || todayLocal()}
              className="landing-form-input mt-2 w-full rounded-[16px] px-4 py-3 text-[0.9375rem]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="landing-panel-table">
            <thead>
              <tr>
                <th>{copy.measureCol}</th>
                <th>{copy.valueCol}</th>
                {showChange ? <th>{copy.changeCol}</th> : null}
              </tr>
            </thead>
            <tbody>
              {MEASURE_FIELDS.map((field) => (
                <tr key={field.key}>
                  <th scope="row">{copy.rows[field.copyKey]}</th>
                  <td>
                    <input
                      name={`measures.${field.key}`}
                      type="number"
                      inputMode="decimal"
                      step="0.1"
                      defaultValue={val(card.measures?.[field.key])}
                      className="landing-form-input w-full min-w-[5.5rem] rounded-[12px] px-3 py-2 text-[0.875rem]"
                    />
                  </td>
                  {showChange ? (
                    <td className="whitespace-nowrap text-[#5a6458]">
                      {formatDelta(previous?.measures?.[field.key], card.measures?.[field.key])}
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <BodyCardPhotosSection copy={copy} card={card} uploadDate={uploadDate} />

        <p className="text-[0.8125rem] leading-relaxed text-[#5a6458]">
          <span className="font-semibold text-[#2f312f]">{copy.guidelinesTitle}. </span>
          {copy.guidelines}
        </p>

        {state.error ? (
          <p className="rounded-[16px] border border-[#8b3a3a]/30 bg-[#8b3a3a]/10 px-4 py-3 text-[0.875rem] text-[#8b3a3a]" role="alert">
            {state.error}
          </p>
        ) : null}

        {state.ok && state.at ? (
          <p className="rounded-[16px] border border-[rgba(63,66,62,0.2)] bg-[rgba(235,235,232,0.92)] px-4 py-3 text-[0.875rem] text-[#2f312f]" role="status">
            {copy.savedCard}
          </p>
        ) : null}

        <SaveButton label={copy.save} savingLabel={copy.saving} />
      </form>
    </div>
  );
}
