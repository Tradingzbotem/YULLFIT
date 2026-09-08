import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nowa koncepcja',
  description: 'Sandbox koncepcji ruchomej wizualizacji treningu YullFit.',
  robots: { index: false, follow: false },
};

export default function NowaKoncepcjaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
