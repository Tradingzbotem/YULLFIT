import Link from 'next/link';
import PublicLandingShell from '@/components/landing/PublicLandingShell';

export default function NotFound() {
  return (
    <PublicLandingShell>
      <div className="py-10 text-center sm:py-16">
        <p className="landing-section-intro__label text-[0.6875rem] font-semibold uppercase tracking-[0.14em]">
          YullFit
        </p>
        <h1 className="mt-3 text-[2.4rem] font-semibold tracking-tight text-white">404</h1>
        <p className="mt-3 text-[0.975rem] text-white/75">Nie znaleziono strony.</p>
        <Link
          href="/"
          className="landing-btn-primary mt-6 inline-flex min-h-12 items-center justify-center rounded-full px-7 text-[0.9375rem] font-semibold"
        >
          Wróć na stronę główną
        </Link>
      </div>
    </PublicLandingShell>
  );
}
