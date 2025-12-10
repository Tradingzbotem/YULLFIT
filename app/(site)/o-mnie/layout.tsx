import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'O mnie | YULLFIT',
  description: 'Kim jestem i jak pracuję — filozofia YULLFIT, bieganie, siła, zdrowe nawyki.',
  alternates: { canonical: '/o-mnie' },
  openGraph: {
    title: 'O mnie | YULLFIT',
    description: 'Poznaj trenerkę YullFit: filozofia, kwalifikacje i podejście bez skrajności.',
    url: '/o-mnie',
    images: [{ url: '/hero.webp' }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}


