// Server Component
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie } from '@/lib/yullfit/utils';
import { listEntries } from '@/lib/db';
import { prisma } from '@/lib/prisma';

export default async function CertificatePage() {
  const cookie = await cookies();
  const userId = getSessionEmailFromCookie(cookie.get('session')?.value ?? '') ?? '';
  const cookieLang = (cookie.get('lang')?.value as ('pl' | 'en' | 'ru' | undefined)) ?? 'pl';
  const relations = userId
    ? await listEntries<{ type?: string; unlocked?: boolean }>(userId, 'relations', { order: 'desc', limit: 50 })
    : [];
  const flag = relations.find((r) => (r.payload?.type ?? '') === 'certificate_unlock');
  const unlocked = !!flag?.payload?.unlocked;

  // Fetch quiz best results for modules 1-10
  let results: Array<{ moduleId: string; score: number }> = [];
  try {
    const raw = await prisma.userQuizResult.findMany({
      where: { userId: userId ? (await prisma.user.findFirst({ where: { email: userId } }))?.id : undefined, lang: cookieLang },
    } as any);
    results = (raw ?? []).map((r: any) => ({ moduleId: String(r.moduleId), score: Number(r.score ?? 0) }));
  } catch { /* optional */ }

  const passThreshold = 60;
  const moduleIds = Array.from({ length: 10 }, (_, i) => String(i + 1));
  const getScore = (id: string) => results.find((r) => r.moduleId === id)?.score ?? null;

  return (
    <div className="container mx-auto px-4 py-8 text-white">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Certyfikat ukończenia kursu YullFit</h1>
        <p className="mt-1 text-white/70">Odbierz certyfikat po odblokowaniu przez trenera.</p>
      </header>

      <section className="mx-auto max-w-4xl">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-lg font-semibold">Jak zdobyć certyfikat?</h2>
          <ol className="mt-2 list-decimal pl-5 text-white/80">
            <li>Przejdź przez moduły 1–10 w wybranym języku.</li>
            <li>Zalicz quiz po każdym module z wynikiem co najmniej {passThreshold}%.</li>
            <li>Po pozytywnym ukończeniu kursu trener może odblokować możliwość pobrania certyfikatu (opcja płatna).</li>
          </ol>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {moduleIds.map((id) => {
            const score = getScore(id);
            const passed = typeof score === 'number' && score >= passThreshold;
            return (
              <a key={id} href={`/konto/modules/${id}?lang=${cookieLang}`} className="group rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-yellow-400/20 text-yellow-200 font-bold">{id}</div>
                  <span className={['text-xs rounded-full border px-2 py-0.5', passed ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300' : 'border-white/10 bg-white/5 text-white/60'].join(' ')}>
                    {typeof score === 'number' ? `${score}%` : '—'}
                  </span>
                </div>
                <div className="mt-3 text-sm text-white/80">{passed ? 'Zaliczony' : 'Do zrobienia'}</div>
                <div className="mt-2 text-sm text-white/70 group-hover:text-white/80">Przejdź do modułu →</div>
              </a>
            );
          })}
        </div>
      </section>

      {unlocked ? (
        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6">
          <h2 className="text-lg font-semibold text-emerald-300">Gratulacje!</h2>
          <p className="mt-2 text-emerald-100/90">Dostęp do certyfikatu został odblokowany. Po ukończeniu wszystkich modułów możesz pobrać certyfikat.</p>
          <form action="/api/certificates/issue" method="post" className="mt-4">
            <input type="hidden" name="userId" defaultValue={userId} />
            <button className="rounded-xl border border-white/15 px-4 py-2 hover:bg-white/10">Wygeneruj certyfikat</button>
          </form>
        </div>
      ) : (
        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-lg font-semibold">Dostęp zablokowany</h2>
          <p className="mt-2 text-white/80">Aby pobrać certyfikat, skontaktuj się z trenerem w celu odblokowania tej opcji (płatna).</p>
        </div>
      )}
    </div>
  );
}


