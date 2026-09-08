'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import LandingContactForm from '@/components/landing/LandingContactForm';
import LandingContactDetails from '@/components/landing/LandingContactDetails';
import LandingFooter from '@/components/landing/LandingFooter';
import { getLandingCopy } from '@/lib/landing-copy';
import { parseLandingLang } from '@/lib/landing-locale';

function KontaktPageContent() {
  const searchParams = useSearchParams();
  const lang = parseLandingLang(searchParams.get('lang'));
  const c = getLandingCopy(lang);

  return (
    <main className="landing-page min-h-screen w-full px-3 pb-8 pt-[5.25rem] antialiased sm:px-5 sm:pb-10 md:pt-28">
      <div className="landing-glass-shell mx-auto w-full max-w-[1120px]">
        <header className="landing-contact-intro max-w-xl">
          <p className="landing-section-intro__label text-[0.6875rem] font-semibold uppercase tracking-[0.14em]">
            {c.contact.quickTitle}
          </p>
          <h1 className="landing-section-intro__title mt-2 text-[1.55rem] font-semibold tracking-tight text-white sm:text-[1.9rem]">
            {c.contact.sectionTitle}
          </h1>
          <p className="landing-section-intro__subtitle mt-2 text-[0.9375rem] leading-relaxed">{c.contact.body}</p>
          {c.contact.reassurance.trim() ? (
            <p className="landing-contact-reassurance mt-3 text-[0.875rem] font-medium leading-relaxed">
              {c.contact.reassurance}
            </p>
          ) : null}
        </header>

        <div className="landing-glass-form mx-auto mt-6 w-full rounded-[26px] border p-4 sm:mt-8 sm:p-7 md:p-8">
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-8">
            <div className="landing-form-column rounded-[22px] border p-5 sm:p-7">
              <LandingContactForm copy={c.contact} lang={lang} />
            </div>
            <LandingContactDetails copy={c.contact} />
          </div>
        </div>

        <LandingFooter lang={lang} />
      </div>
    </main>
  );
}

export default function KontaktPage() {
  return (
    <Suspense
      fallback={
        <main className="landing-page min-h-screen w-full px-3 pb-8 pt-[5.25rem] antialiased sm:px-5 md:pt-28">
          <div className="landing-glass-shell mx-auto w-full max-w-[1120px] min-h-[40vh]" />
        </main>
      }
    >
      <KontaktPageContent />
    </Suspense>
  );
}
