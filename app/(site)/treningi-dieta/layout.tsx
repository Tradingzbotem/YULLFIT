import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Treningi i dieta | YULLFIT',
  description: 'Indywidualne plany treningowe, prosta dieta i wsparcie 1:1. Bez skrajności.',
  alternates: { canonical: '/treningi-dieta' },
  openGraph: {
    title: 'Treningi i dieta | YULLFIT',
    description: 'Plan dopasowany do życia, smaczne jedzenie i realny efekt.',
    url: '/treningi-dieta',
    images: [{ url: '/hero.webp' }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}


