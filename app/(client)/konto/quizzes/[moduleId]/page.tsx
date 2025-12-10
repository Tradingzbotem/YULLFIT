import { QuizLoader } from '@/components/quiz/QuizLoader';

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ moduleId: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { moduleId } = await params;
  const sp = await searchParams;
  const langParam = sp?.lang;
  const lang = typeof langParam === 'string' ? langParam : 'EN';

  return <QuizLoader moduleId={moduleId} lang={lang} />;
}


