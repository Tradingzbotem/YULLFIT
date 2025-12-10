import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kontakt | YULLFIT',
  description: 'Współprace, media i konsultacje — napisz wiadomość.',
  alternates: { canonical: '/kontakt' },
  openGraph: {
    title: 'Kontakt | YULLFIT',
    description: 'Zapytania komercyjne, konsultacje, media — skontaktuj się.',
    url: '/kontakt',
    images: [{ url: '/hero.webp' }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}


