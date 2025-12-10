"use client";

import React, { Suspense } from 'react';
import { I18nProvider } from '@/lib/i18n';
import ToastHost from '@/components/ToastHost';
import Nav from '@/components/Nav';
import TrialModal from '@/components/TrialModal';

export default function ClientApp({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      {/* Global animated purple glow is rendered by layout; this wraps the app's client features */}
      <div className="relative z-10">
        <ToastHost />
        <Suspense>
          <Nav />
        </Suspense>
        {children}
        <TrialModal />
      </div>
    </I18nProvider>
  );
}


