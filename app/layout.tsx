// app/layout.tsx
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Inter, Poppins, Allura, Outfit, Manrope, Caveat } from 'next/font/google';
import ClientApp from './ClientApp';

const inter = Inter({
  subsets: ['latin-ext'],
  variable: '--font-body',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin-ext'],
  weight: ['300', '400', '600', '800'],
  variable: '--font-heading',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin-ext'],
  weight: ['200', '300', '400', '600', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const signature = Allura({
  subsets: ['latin-ext'],
  weight: '400',
  variable: '--font-signature',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin-ext', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hand',
  display: 'swap',
});


export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://yullfit.pl'),
  title: {
    default: 'YULLFIT — zdrowie, trening, dieta',
    template: '%s | YULLFIT',
  },
  description: 'Marka własna: blog, współprace, e‑booki i konsultacje online (treningi i dieta).',
  applicationName: 'YULLFIT',
  keywords: ['trening', 'dieta', 'odchudzanie', 'zdrowie', 'jadłospis', 'trener'],
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'YULLFIT',
    title: 'YULLFIT — zdrowie, trening, dieta',
    description: 'Trening, odżywianie i wsparcie bez skrajności. Programy indywidualne i konsultacje.',
    url: '/',
    images: [{ url: '/hero.webp', width: 1200, height: 630, alt: 'YullFit' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@yullfit',
    creator: '@yullfit',
    title: 'YULLFIT — zdrowie, trening, dieta',
    description: 'Trening, odżywianie i wsparcie bez skrajności.',
    images: ['/hero.webp'],
  },
  alternates: {
    canonical: '/',
    languages: {
      'pl': '/',
      'en': '/en',
      'ru': '/ru',
    },
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#7e3ff2',
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className="h-full">
      <body className={`${inter.variable} ${poppins.variable} ${outfit.variable} ${manrope.variable} ${signature.variable} ${caveat.variable} min-h-screen antialiased bg-gradient-to-br from-[#1a1a1d] via-[#1c1526] to-[#000000] text-white`}>
        {/* Global animated purple glow */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -left-32 w-[60vw] max-w-[900px] aspect-square rounded-full bg-[#7e3ff2] blur-3xl opacity-20 animate-[pulse_8s_ease-in-out_infinite]" />
          <div className="absolute -bottom-48 -right-40 w-[55vw] max-w-[800px] aspect-square rounded-full bg-[#a855f7] blur-3xl opacity-15 animate-[pulse_10s_ease-in-out_infinite]" />
        </div>

        <ClientApp>
          {children}
        </ClientApp>
      </body>
    </html>
  );
}

// ToastHost moved to client component in components/ToastHost.tsx
