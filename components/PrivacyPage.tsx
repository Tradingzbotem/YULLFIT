'use client';

import LegalPage from '@/components/LegalPage';
import { getPrivacyCopy } from '@/lib/privacy-copy';

export default function PrivacyPage() {
  return <LegalPage getCopy={getPrivacyCopy} />;
}
