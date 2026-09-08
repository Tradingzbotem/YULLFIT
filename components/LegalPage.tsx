'use client';

import Link from 'next/link';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import type { TermsCopy } from '@/lib/terms-copy';
import LandingFooter from '@/components/landing/LandingFooter';
import { landingHref, parseLandingLang, type LandingLang } from '@/lib/landing-locale';

function LegalPageContent({ getCopy }: { getCopy: (lang: LandingLang) => TermsCopy }) {
  const searchParams = useSearchParams();
  const lang = parseLandingLang(searchParams.get('lang'));
  const c = getCopy(lang);

  return (
    <main className="landing-page min-h-screen w-full px-3 pb-8 pt-20 antialiased sm:px-5 sm:pb-10 md:pt-24 lg:pt-28">
      <div className="landing-glass-shell mx-auto w-full max-w-[1440px]">
        <article className="landing-legal mx-auto w-full max-w-[42rem] px-4 pb-10 pt-2 sm:px-6">
          <Link
            href={landingHref(lang)}
            className="landing-legal__back inline-flex items-center gap-1.5 text-[0.8125rem] font-medium"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden />
            {c.backHome}
          </Link>

          <header className="mt-8">
            <h1 className="landing-legal__title text-[1.75rem] font-semibold tracking-tight sm:text-[2rem]">
              {c.title}
            </h1>
            <p className="landing-legal__intro mt-4 text-[0.95rem] leading-[1.7]">{c.intro}</p>
            <p className="landing-legal__meta mt-3 text-[0.8125rem] font-medium">{c.updated}</p>
          </header>

          <div className="landing-legal__rule mt-8" aria-hidden />

          {c.sections.map((section) => (
            <section key={section.title} className="landing-legal__section mt-10">
              <h2 className="text-[1.125rem] font-semibold tracking-tight sm:text-[1.2rem]">
                {section.title}
              </h2>
              {section.blocks.map((block, index) =>
                block.type === 'p' ? (
                  <p key={index} className="mt-3 text-[0.9375rem] leading-[1.75]">
                    {block.text}
                  </p>
                ) : (
                  <ul key={index} className="landing-legal__list mt-3 space-y-2 pl-5 text-[0.9375rem] leading-[1.7]">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
        </article>
        <LandingFooter lang={lang} />
      </div>
    </main>
  );
}

export default function LegalPage({ getCopy }: { getCopy: (lang: LandingLang) => TermsCopy }) {
  return (
    <Suspense
      fallback={
        <main className="landing-page min-h-screen w-full px-3 pb-8 pt-24 antialiased sm:px-5 sm:pt-28">
          <div className="landing-glass-shell mx-auto w-full max-w-[1440px] min-h-[40vh]" />
        </main>
      }
    >
      <LegalPageContent getCopy={getCopy} />
    </Suspense>
  );
}
