'use client';

import LegalPage from '@/components/LegalPage';
import { getTermsCopy } from '@/lib/terms-copy';

export default function TermsPage() {
  return <LegalPage getCopy={getTermsCopy} />;
}
