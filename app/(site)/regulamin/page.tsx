import type { Metadata } from 'next';
import TermsPage from '@/components/TermsPage';

export const metadata: Metadata = {
  title: 'Regulamin',
  description: 'Regulamin korzystania z platformy YullFit — zasady konta, funkcji i korzystania z serwisu.',
  alternates: { canonical: '/regulamin' },
  robots: { index: true, follow: true },
};

export default function RegulaminRoute() {
  return <TermsPage />;
}
