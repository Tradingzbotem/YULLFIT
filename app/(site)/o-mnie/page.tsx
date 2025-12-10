// app/(site)/o-mnie/page.tsx
"use client";
import Footer from '@/components/Footer';
import Image from 'next/image';
import { useI18n } from '@/lib/i18n';

export default function OMniePage() {
  const { t } = useI18n();
  return (
    <main>
      <section className="relative">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-24 -left-20 w-96 h-96 bg-[#7e3ff2] blur-3xl opacity-20 rounded-full" />
          <div className="absolute -bottom-28 -right-24 w-[28rem] h-[28rem] bg-[#a855f7] blur-3xl opacity-20 rounded-full" />
        </div>
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div className="order-2 md:order-1">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white">{t('aboutPage.title')}</h1>
            <p className="mt-5 text-lg text-gray-300 leading-relaxed">{t('aboutPage.p1')}</p>

            <h2 className="mt-10 text-2xl font-semibold text-white">{t('aboutPage.medalsTitle')}</h2>
            <p className="mt-3 text-gray-300 leading-relaxed">{t('aboutPage.medalsP1')}</p>

            <h2 className="mt-8 text-2xl font-semibold text-white">{t('aboutPage.certsTitle')}</h2>
            <p className="mt-3 text-gray-300 leading-relaxed">{t('aboutPage.certsP1')}</p>

            <h2 className="mt-8 text-2xl font-semibold text-white">{t('aboutPage.philosophyTitle')}</h2>
            <p className="mt-3 text-gray-300 leading-relaxed">{t('aboutPage.philosophyP1')}</p>

            <blockquote className="mt-8 border-l-2 border-[#a855f7] pl-5 italic text-gray-300">{t('aboutPage.quote')}</blockquote>

            <h2 className="mt-10 text-2xl font-semibold text-white">{t('aboutPage.forYouTitle')}</h2>
            <ul className="mt-4 space-y-2 text-gray-300">
              <li>{t('aboutPage.li1')}</li>
              <li>{t('aboutPage.li2')}</li>
              <li>{t('aboutPage.li3')}</li>
              <li>{t('aboutPage.li4')}</li>
              <li>{t('aboutPage.li5')}</li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/treningi-dieta" className="bg-[#7e3ff2] hover:bg-[#9b5ffb] text-white font-semibold rounded-full px-6 py-2">{t('aboutPage.ctaPrograms')}</a>
              <a href="/kontakt" className="btn btn-outline">{t('aboutPage.ctaContact')}</a>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative w-full max-w-xl md:ml-auto">
              <div aria-hidden className="absolute -top-10 -right-10 w-72 h-72 bg-[#7e3ff2] blur-3xl opacity-40 rounded-full" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                <div className="relative self-start rounded-2xl overflow-hidden drop-shadow-[0_0_40px_rgba(126,63,242,0.4)]">
                  <Image src="/photos/o mnie 1.png" alt={t('aboutPage.imageAlt')} width={1200} height={1500} className="block w-full h-auto object-cover rounded-2xl ring-1 ring-white/10" />
                </div>
                <div className="relative self-start rounded-2xl overflow-hidden drop-shadow-[0_0_40px_rgba(126,63,242,0.4)]">
                  <Image src="/photos/o mnie 2.png" alt={t('aboutPage.imageAlt')} width={1200} height={1500} className="block w-full h-auto object-cover rounded-2xl ring-1 ring-white/10" />
                </div>
                <div className="relative self-start rounded-2xl overflow-hidden drop-shadow-[0_0_40px_rgba(126,63,242,0.4)]">
                  <Image src="/photos/o mnie 3.jpg" alt={t('aboutPage.imageAlt')} width={1200} height={1500} className="block w-full h-auto object-cover rounded-2xl ring-1 ring-white/10" />
                </div>
                <div className="relative self-start rounded-2xl overflow-hidden drop-shadow-[0_0_40px_rgba(126,63,242,0.4)]">
                  <Image src="/photos/o mnie 4.jpg" alt={t('aboutPage.imageAlt')} width={1200} height={1500} className="block w-full h-auto object-cover rounded-2xl ring-1 ring-white/10" />
                </div>
                <div className="relative self-start rounded-2xl overflow-hidden drop-shadow-[0_0_40px_rgba(126,63,242,0.4)]">
                  <Image src="/photos/o mnie 5.png" alt={t('aboutPage.imageAlt')} width={1200} height={1500} className="block w-full h-auto object-cover rounded-2xl ring-1 ring-white/10" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

