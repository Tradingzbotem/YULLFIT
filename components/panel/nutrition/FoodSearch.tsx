'use client';

import { Fragment, useEffect, useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { formatMacro, productName, scaleMicros, searchLocalProducts } from '@/lib/foods/catalog';
import type { LandingCopy } from '@/lib/landing-copy';
import type { LandingLang } from '@/lib/landing-locale';
import type { FoodProduct } from '@/lib/foods/types';
import MicroGrid from './MicroGrid';

type Copy = LandingCopy['panel']['calorieTable'];

export default function FoodSearch({
  copy,
  lang,
  selectedId,
  onSelect,
}: {
  copy: Copy;
  lang: LandingLang;
  selectedId?: string;
  onSelect: (product: FoodProduct) => void;
}) {
  const [query, setQuery] = useState('');
  const [remote, setRemote] = useState<FoodProduct[]>([]);
  const [searching, setSearching] = useState(false);
  const [openMicrosId, setOpenMicrosId] = useState<string | null>(null);

  const localResults = useMemo(() => searchLocalProducts(query, query.trim() ? 80 : 40, lang), [query, lang]);

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setRemote([]);
      setSearching(false);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(`/api/foods/search?q=${encodeURIComponent(q)}&lang=${lang}`, {
          signal: controller.signal,
          cache: 'no-store',
        });
        if (!res.ok) {
          setRemote([]);
          return;
        }
        const data = (await res.json()) as { products?: FoodProduct[] };
        setRemote(data.products ?? []);
      } catch (err) {
        if ((err as { name?: string }).name !== 'AbortError') setRemote([]);
      } finally {
        setSearching(false);
      }
    }, 350);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query, lang]);

  const results = useMemo(() => {
    const seen = new Set(localResults.map((p) => p.id));
    const extra = remote.filter((p) => !seen.has(p.id));
    return [...localResults, ...extra];
  }, [localResults, remote]);

  return (
    <div>
      <label htmlFor="calorie-search" className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
        {copy.searchLabel}
      </label>
      <div className="relative mt-2">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5a6458]" strokeWidth={1.8} />
        <input
          id="calorie-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={copy.searchPlaceholder}
          autoComplete="off"
          className="landing-form-input w-full rounded-[16px] py-3 pl-11 pr-4 text-[0.9375rem]"
        />
      </div>

      <div className="mt-5">
        <p className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">
          {copy.results}
          {searching ? <span className="ml-2 normal-case tracking-normal text-[#5a6458]">{copy.searching}</span> : null}
        </p>
        <div className="mt-3 max-h-[28rem] overflow-auto rounded-[16px] border border-[rgba(55,58,54,0.12)] bg-white/40">
          {results.length === 0 ? (
            <p className="px-4 py-6 text-[0.9rem] text-[#4a4e4a]">{copy.noResults}</p>
          ) : (
            <table className="landing-panel-table">
              <thead>
                <tr>
                  <th>{copy.product}</th>
                  <th>kcal</th>
                  <th>{copy.proteinShort}</th>
                  <th>{copy.carbsShort}</th>
                  <th>{copy.fatShort}</th>
                </tr>
              </thead>
              <tbody>
                {results.map((product) => {
                  const active = selectedId === product.id;
                  const microsOpen = openMicrosId === product.id;
                  return (
                    <Fragment key={product.id}>
                      <tr
                        tabIndex={0}
                        className={`cursor-pointer ${active || microsOpen ? 'bg-[rgba(63,66,62,0.08)]' : 'hover:bg-white/50'}`}
                        onClick={() => onSelect(product)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelect(product);
                          }
                        }}
                      >
                        <th>
                          <span className="block">{productName(product, lang)}</span>
                          <span className="mt-0.5 block text-[0.7rem] font-medium normal-case tracking-normal text-[#5a6458]">
                            {product.brand ? `${product.brand} · ` : ''}
                            {product.source === 'local' ? copy.sourceLocal : copy.sourceCatalog}
                            {' · '}
                            {copy.per100}
                          </span>
                          <button
                            type="button"
                            className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-[rgba(55,58,54,0.14)] bg-white/70 px-2 py-0.5 text-[0.68rem] font-semibold normal-case tracking-normal text-[#5a6458] hover:bg-white"
                            aria-expanded={microsOpen}
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenMicrosId(microsOpen ? null : product.id);
                            }}
                          >
                            {copy.microsTitle}
                            <ChevronDown
                              className={`h-3 w-3 transition-transform ${microsOpen ? 'rotate-180' : ''}`}
                              strokeWidth={2}
                              aria-hidden
                            />
                          </button>
                        </th>
                        <td>{formatMacro(product.calories, 0)}</td>
                        <td>{formatMacro(product.protein)}</td>
                        <td>{formatMacro(product.carbs)}</td>
                        <td>{formatMacro(product.fat)}</td>
                      </tr>
                      {microsOpen ? (
                        <tr key={`${product.id}-micros`} className="bg-[rgba(63,66,62,0.04)]">
                          <td colSpan={5} className="px-3 py-3">
                            <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-[#5a6458]">
                              {copy.microsTitle} · {copy.per100}
                            </p>
                            <MicroGrid copy={copy} micros={scaleMicros(product, 100)} />
                          </td>
                        </tr>
                      ) : null}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
