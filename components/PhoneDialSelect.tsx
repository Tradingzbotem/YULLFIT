'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { LandingLang } from '@/lib/landing-locale';
import { PHONE_COUNTRIES, phoneCountryLabel } from '@/lib/phone';

export default function PhoneDialSelect({
  id,
  value,
  lang,
  searchLabel,
  ariaLabel,
  onChange,
}: {
  id: string;
  value: string;
  lang: LandingLang;
  searchLabel: string;
  ariaLabel: string;
  onChange: (dial: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const selected = PHONE_COUNTRIES.find((country) => country.dial === value) ?? PHONE_COUNTRIES[0];
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PHONE_COUNTRIES;
    return PHONE_COUNTRIES.filter((country) => {
      const label = phoneCountryLabel(country, lang).toLowerCase();
      return label.includes(q) || country.dial.includes(q) || country.en.toLowerCase().includes(q);
    });
  }, [lang, query]);

  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus();

    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setQuery('');
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        setQuery('');
      }
    }
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="landing-phone-dial">
      <button
        id={id}
        type="button"
        className="landing-form-input landing-phone-dial__button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <span>{selected.dial}</span>
        <span className="landing-phone-dial__chevron" aria-hidden="true" />
      </button>
      {open && (
        <div className="landing-phone-dial__panel">
          <input
            ref={searchRef}
            type="text"
            value={query}
            placeholder={searchLabel}
            aria-label={searchLabel}
            className="landing-form-input landing-phone-dial__search"
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.preventDefault();
            }}
          />
          <ul className="landing-phone-dial__list" role="listbox" aria-label={ariaLabel}>
            {filtered.map((country) => (
              <li key={country.iso}>
                <button
                  type="button"
                  role="option"
                  aria-selected={country.dial === selected.dial}
                  className={`landing-phone-dial__option${country.dial === selected.dial ? ' is-active' : ''}`}
                  onClick={() => {
                    onChange(country.dial);
                    setOpen(false);
                    setQuery('');
                  }}
                >
                  {phoneCountryLabel(country, lang)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
