'use client';

import Link from 'next/link';
import Image from 'next/image';
// Inline icons to avoid external icon dependency issues
function FlameIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2s4 3 4 7a4 4 0 11-8 0c0-2 1-3 2-4 0 2 2 3 2 3s2-1 2-3c1 1 2 2 2 4a6 6 0 11-12 0C4 5 8 2 8 2s1 1 2 2c0-1 2-2 2-2z" />
    </svg>
  );
}
function TargetIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <path d="M22 12h-2" />
      <path d="M12 2v2" />
      <path d="M2 12h2" />
      <path d="M12 22v-2" />
    </svg>
  );
}
function SparklesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M5 3l1.5 3L10 7.5 6.5 9 5 12l-1.5-3L0 7.5 3.5 6 5 3zM19 11l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z" />
    </svg>
  );
}
function QuoteIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M7 7h5v5H9a3 3 0 00-3 3v2H3v-2a5 5 0 014-5V7zm10 0h5v5h-3a3 3 0 00-3 3v2h-3v-2a5 5 0 014-5V7z" />
    </svg>
  );
}
import Reveal from '@/components/Reveal';
import { useI18n } from '@/lib/i18n';

export default function MotivationPage() {
  const { t } = useI18n();
  return (
    <main className="relative isolate min-h-[100dvh] bg-[#0b0711] text-white">
      {/* TŁO: radial glow + delikatny grain */}
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            'radial-gradient(1200px 600px at 70% 10%, rgba(139,92,246,0.18), transparent 60%), radial-gradient(1000px 700px at 15% 30%, rgba(216,180,254,0.12), transparent 55%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage:
            "url('data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%27160%27 height=%27160%27 viewBox=%270 0 160 160%27><filter id=%27n%27 x=%270%27 y=%270%27><feTurbulence type=%27fractalNoise%27 baseFrequency=%270.65%27 numOctaves=%272%27 stitchTiles=%27stitch%27/></filter><rect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27 opacity=%270.65%27/></svg>')",
        }}
      />

      {/* HERO */}
      <section className="relative mx-auto max-w-6xl px-6 sm:px-8 pt-20 sm:pt-28">
        <Reveal className="max-w-3xl" as="div" >
          <h1
            id="mot-hero"
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[0.95] tracking-[-0.02em]"
          >
            {t('motivation.hero.titlePrefix')} {' '}
            <span className="bg-gradient-to-r from-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
              {t('motivation.hero.titleHighlight')}
            </span>
          </h1>
          <p className="mt-6 text-zinc-300 text-lg md:text-xl">{t('motivation.hero.subtitle')}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#dzialaj"
              className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 bg-gradient-to-r from-fuchsia-600 to-violet-600 font-semibold hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
            >
              <FlameIcon className="size-5" />
              {t('motivation.hero.ctaNow')}
            </Link>
            <Link
              href="/#programy"
              className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 border border-white/15 bg-white/5 backdrop-blur-md hover:bg-white/10"
            >
              <TargetIcon className="size-5" />
              {t('motivation.hero.ctaChoose')}
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ARTYKUŁ */}
      <section className="relative mx-auto max-w-6xl px-6 sm:px-8 pb-28 pt-12">
        <div className="grid grid-cols-12 gap-6">
          {/* LEWA SZPALTA (treść) */}
          <article className="col-span-12 lg:col-span-8">
            <Card>
              <Prose>
                <h2>{t('motivation.article.h1')}</h2>
                <p>{t('motivation.article.p1')}</p>

                <div className="my-6">
                  <Figure src="/photos/Zdjęcie do motywacja 1.png" alt={t('motivation.article.img1Alt')} />
                </div>
                <p>{t('motivation.article.p1b')}</p>

                <PullQuote>
                  {t('motivation.article.quote1')}
                </PullQuote>

                <h2>{t('motivation.article.h2')}</h2>
                <p>{t('motivation.article.p2a')}</p>
                <p>{t('motivation.article.p2b')}</p>

                <div className="my-6">
                  <Figure src="/photos/Zdjęcie do motywacja 2.png" alt={t('motivation.article.img2Alt')} />
                </div>

                <h2>{t('motivation.article.h3')}</h2>
                <p>{t('motivation.article.p3a')}</p>
                <p>{t('motivation.article.p3b')}</p>

                <h2>{t('motivation.article.h4')}</h2>
                <p>{t('motivation.article.p4a')}</p>
                <ul>
                  <li>{t('motivation.article.li1')}</li>
                  <li>{t('motivation.article.li2')}</li>
                </ul>

                <h2>{t('motivation.article.h5')}</h2>
                <p>{t('motivation.article.p5')}</p>

                <PullQuote>
                  {t('motivation.article.quote2')}
                </PullQuote>

                <h2>{t('motivation.article.h6')}</h2>
                <p>{t('motivation.article.p6')}</p>

                <div className="my-6">
                  <Figure src="/photos/Zdjęcie do motywacja 3.png" alt={t('motivation.article.img3Alt')} />
                </div>

                <h2>{t('motivation.article.h7')}</h2>
                <p>{t('motivation.article.p7')}</p>

                <h2>{t('motivation.article.h8')}</h2>
                <ul>
                  <li><strong>{t('motivation.article.remember1')}</strong></li>
                  <li><strong>{t('motivation.article.remember2')}</strong></li>
                  <li><strong>{t('motivation.article.remember3')}</strong></li>
                  <li>{t('motivation.article.remember4')}</li>
                  <li>{t('motivation.article.remember5')}</li>
                </ul>

                <PullQuote>
                  {t('motivation.article.conclusion')}
                </PullQuote>

                <p className="text-zinc-300">{t('motivation.article.conclusion')}</p>
              </Prose>
            </Card>

            {/* CTA */}
            <div
              id="dzialaj"
              className="mt-10 rounded-2xl border border-white/10 bg-gradient-to-r from-fuchsia-600/20 to-violet-600/10 px-6 sm:px-8 py-8 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.35)] reveal-start reveal-in"
              style={{ transition: 'opacity 600ms ease-out 40ms, transform 600ms ease-out 40ms' }}
            >
              <div className="flex items-start gap-4">
                <SparklesIcon className="size-6 mt-1 text-fuchsia-300" />
                <div>
                  <h3 className="text-2xl font-bold">{t('motivation.cta.title')}</h3>
                  <p className="mt-2 text-zinc-300">{t('motivation.cta.desc')}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href="/#programy"
                      className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 bg-gradient-to-r from-fuchsia-600 to-violet-600 font-semibold hover:opacity-90"
                    >
                      <FlameIcon className="size-5" />
                      {t('motivation.cta.primary')}
                    </Link>
                    <Link
                      href="#"
                      className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 border border-white/15 bg-white/5 hover:bg-white/10"
                    >
                      <TargetIcon className="size-5" />
                      {t('motivation.cta.secondary')}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* PRAWA SZPALTA (sticky boksy) */}
          <aside className="col-span-12 lg:col-span-4 lg:pl-2">
            <div className="lg:sticky lg:top-24 space-y-4">
              <TipCard title={t('motivation.aside.tip1Title')} text={t('motivation.aside.tip1Text')} />
              <TipCard title={t('motivation.aside.tip2Title')} text={t('motivation.aside.tip2Text')} />
              <TipCard title={t('motivation.aside.tip3Title')} text={t('motivation.aside.tip3Text')} />
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

/* ───────────────────────────────────────────────────────────── */

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)] reveal-start reveal-in" style={{ transition: 'opacity 600ms ease-out 20ms, transform 600ms ease-out 20ms' }}>
      {children}
    </div>
  );
}

function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="prose prose-invert max-w-none prose-headings:tracking-[-0.01em] prose-h2:text-2xl sm:prose-h2:text-3xl prose-p:text-zinc-200 prose-li:text-zinc-200 prose-strong:text-white prose-em:text-zinc-100">
      {children}
    </div>
  );
}

function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-8 rounded-2xl border border-white/10 bg-gradient-to-r from-white/5 to-transparent p-6 relative overflow-hidden">
      <QuoteIcon className="absolute -left-2 -top-2 size-10 text-fuchsia-300/40" />
      <p className="pl-8 text-lg text-zinc-100 italic">{children}</p>
    </div>
  );
}

function TipCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 reveal-start reveal-in" style={{ transition: 'opacity 600ms ease-out 20ms, transform 600ms ease-out 20ms' }}>
      <h4 className="font-semibold">{title}</h4>
      <p className="mt-1 text-zinc-300 text-sm">{text}</p>
    </div>
  );
}

function Figure({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-white/5">
      <Image src={src} alt={alt} fill className="object-cover" sizes="(min-width: 1024px) 720px, 90vw" />
    </figure>
  );
}


