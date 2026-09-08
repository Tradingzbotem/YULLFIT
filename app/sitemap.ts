import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://yullfit.pl';
  const now = new Date().toISOString();
  const paths = [
    '/',
    '/kontakt',
    '/polityka-prywatnosci',
    '/regulamin',
  ];
  return paths.map((p) => ({ url: `${base}${p}`, lastModified: now, changeFrequency: 'weekly', priority: p === '/' ? 1 : 0.6 }));
}


