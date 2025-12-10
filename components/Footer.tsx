// components/Footer.tsx
"use client";
import { useI18n } from '@/lib/i18n';

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="relative mt-16 bg-black/60 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-gray-300 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-6">
        <div>
          <p className="font-extrabold tracking-tight text-white">YULLFIT</p>
          <p className="mt-2 max-w-xs">{t('footer.tagline')}</p>
        </div>
        <nav className="flex md:justify-center items-center gap-5">
          <a href="/o-mnie" className="link-underline text-white">{t('footer.about')}</a>
          <span className="hidden md:inline text-white/30">·</span>
          <a href="/kontakt" className="link-underline text-white">{t('footer.contact')}</a>
          <span className="hidden md:inline text-white/30">·</span>
          <a href="/polityka-prywatnosci" className="link-underline text-white">{t('footer.privacy')}</a>
        </nav>
        <div className="md:text-right">
          <p>© {new Date().getFullYear()} YULLFIT</p>
        </div>
      </div>
    </footer>
  );
}


