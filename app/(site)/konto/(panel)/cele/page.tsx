import { redirect } from 'next/navigation';
import { parseLandingLang, withLandingLang } from '@/lib/landing-locale';

export default async function GoalsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const sp = await searchParams;
  const lang = parseLandingLang(sp.lang);
  redirect(withLandingLang('/konto/wymiary#cele', lang));
}
