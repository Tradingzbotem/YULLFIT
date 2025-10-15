// components/Nav.tsx
'use client';


import Link from 'next/link';
import { usePathname } from 'next/navigation';


const links = [
  { href: '/(site)/treningi-dieta', label: 'Treningi i dieta' },
  { href: '/(site)/o-mnie', label: 'O mnie' },
  { href: '/(site)/kontakt', label: 'Kontakt' },
];


export default function Nav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur border-b border-neutral-200">
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-extrabold tracking-tight text-xl">
          YULLFIT
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => {
            const active = pathname?.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`text-sm font-medium transition-colors hover:text-black ${active ? 'text-black' : 'text-neutral-600'
                  }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/(site)/kontakt"
            className="inline-flex items-center rounded-xl border border-neutral-300 px-3 py-1.5 text-sm font-medium hover:bg-neutral-50"
          >
            Współpraca
          </Link>
          <Link
            href="/konto" /* TODO: przyszłe logowanie */
            className="inline-flex items-center rounded-xl bg-black text-white px-3 py-1.5 text-sm font-semibold hover:opacity-90"
          >
            Zaloguj
          </Link>
        </div>
      </div>
    </header>
  );
}


