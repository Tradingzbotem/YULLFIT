'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getLandingCopy } from '@/lib/landing-copy';
import { getPrivacyCopy } from '@/lib/privacy-copy';
import { getTermsCopy } from '@/lib/terms-copy';
import { withLandingLang, type LandingLang } from '@/lib/landing-locale';

const linkClass =
  'underline decoration-white/25 underline-offset-4 transition hover:decoration-white/60';

export default function LandingFooter({ lang }: { lang: LandingLang }) {
  const pathname = usePathname();
  const c = getLandingCopy(lang);
  const links = [
    { href: '/kontakt', label: c.contact.quickTitle },
    { href: '/regulamin', label: getTermsCopy(lang).linkLabel },
    { href: '/polityka-prywatnosci', label: getPrivacyCopy(lang).linkLabel },
  ].filter((link) => pathname !== link.href);

  return (
    <footer className="landing-footer px-4 py-4 text-center text-[0.6875rem] font-medium leading-relaxed tracking-wide backdrop-blur-[10px] sm:py-5 sm:text-xs">
      <p>{c.footer}</p>
      {links.length > 0 ? (
        <p className="mt-1.5">
          {links.map((link, index) => (
            <span key={link.href}>
              {index > 0 ? (
                <span className="mx-2 text-white/35" aria-hidden>
                  ·
                </span>
              ) : null}
              <Link href={withLandingLang(link.href, lang)} className={linkClass}>
                {link.label}
              </Link>
            </span>
          ))}
        </p>
      ) : null}
    </footer>
  );
}
