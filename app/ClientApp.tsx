"use client";

import React, { Suspense } from 'react';
import { usePathname } from 'next/navigation';
import { I18nProvider } from '@/lib/i18n';
import ToastHost from '@/components/ToastHost';
import Nav from '@/components/Nav';
import TrialModal from '@/components/TrialModal';
import PublicMobileBottomNav from '@/components/public/mobile/PublicMobileBottomNav';
import { isPublicAppPath } from '@/lib/mobile-chrome';

function isConceptSandbox(pathname: string | null) {
  return pathname === '/nowakoncepcja' || Boolean(pathname?.startsWith('/nowakoncepcja/'));
}

function AppFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (isConceptSandbox(pathname)) {
    return <>{children}</>;
  }

  const publicPad = isPublicAppPath(pathname);
  return (
    <div className={`relative z-10${publicPad ? ' app-mobile-public-pad' : ''}`}>
      <ToastHost />
      <Suspense>
        <Nav />
      </Suspense>
      {children}
      <Suspense>
        <PublicMobileBottomNav />
      </Suspense>
      <TrialModal />
    </div>
  );
}

export default function ClientApp({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <Suspense>
        <AppFrame>{children}</AppFrame>
      </Suspense>
    </I18nProvider>
  );
}
