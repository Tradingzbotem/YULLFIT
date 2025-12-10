// components/HeroBand.tsx
"use client";
import Image from 'next/image';
import { useI18n } from '@/lib/i18n';


export default function HeroBand() {
  const { t } = useI18n();
  return (
    <section className="relative overflow-hidden section">
      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-10 md:pt-24 md:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          <div>
            <p className="signature text-xl text-neutral-700">YullFit</p>
            <h1 className="mt-2 text-4xl md:text-6xl font-extrabold leading-[1.05] tracking-tight animate-fade-up">
              {t('hero.title')}
            </h1>
            <p className="mt-4 text-neutral-700 text-lg animate-fade-up" style={{ animationDelay: '70ms' }}>
              {t('hero.subtitle')}
            </p>
            <div className="mt-7 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: '120ms' }}>
              <button onClick={() => window.dispatchEvent(new CustomEvent('open-trial-modal'))} className="btn btn-primary hover:shadow">
                {t('hero.btn.primary')}
              </button>
              <a href="#courses" className="btn btn-outline">
                {t('hero.btn.secondary')}
              </a>
            </div>
            <div className="mt-8 flex items-center gap-4 text-neutral-800">
              <div className="text-3xl md:text-4xl font-extrabold">{t('home.stats.count')}</div>
              <div className="text-sm md:text-base text-neutral-600 max-w-[22ch]">{t('home.stats.label')}</div>
            </div>
          </div>
          <div className="relative">
            <div className="relative w-full aspect-[4/3] rounded-[28px] overflow-hidden border border-white/10 bg-white/5 shadow-sm hover:shadow-md transition hover-lift photo-unify photo-overlay-warm photo-grain">
              <Image
                src="/photos/zdjęcie na stronę główną.png"
                alt="YullFit — hero"
                fill
                priority
                className="object-cover object-center"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5 text-white text-center">
                <p className="animate-fade-up" style={{ animationDelay: '150ms' }}>{t('hero.cardText')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

