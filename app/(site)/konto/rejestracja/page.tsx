// app/(site)/konto/rejestracja/page.tsx
import { Suspense } from 'react';
import ClientOfficeAuth from '@/components/ClientOfficeAuth';

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <main className="landing-page min-h-screen w-full px-3 pb-10 pt-6 antialiased sm:px-5 md:pt-24 lg:pt-28">
          <div className="landing-glass-shell mx-auto w-full max-w-[560px] min-h-[40vh]" />
        </main>
      }
    >
      <ClientOfficeAuth mode="register" />
    </Suspense>
  );
}
