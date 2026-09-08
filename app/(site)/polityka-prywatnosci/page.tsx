import type { Metadata } from 'next';
import PrivacyPage from '@/components/PrivacyPage';

export const metadata: Metadata = {
  title: 'Polityka prywatności',
  description: 'Polityka prywatności YullFit — zasady przetwarzania danych osobowych w serwisie.',
  alternates: { canonical: '/polityka-prywatnosci' },
  robots: { index: true, follow: true },
};

export default function PolitykaPrywatnosciRoute() {
  return <PrivacyPage />;
}
