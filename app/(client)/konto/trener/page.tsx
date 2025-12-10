export const dynamic = 'force-dynamic';
export const revalidate = 0;
import { listChat, sendMessage } from '@/app/(client)/konto/actions/trainer';
import { cookies } from 'next/headers';
import { getSessionEmailFromCookie, isAdminEmail } from '@/lib/yullfit/utils';
import Link from 'next/link';
import type { DbRecord } from '@/lib/db';
import type { Message } from '@/lib/schemas/konto';

export default async function CoachChatPage() {
  const cookieStore = await cookies();
  const email = getSessionEmailFromCookie(cookieStore.get('session')?.value ?? '') ?? '';
  const isAdmin = isAdminEmail(email);
  const rows = await listChat(100);

  if (isAdmin) {
    // Soft server-side redirect for admins to the dedicated admin panel
    // Note: in RSC we return a link instead of redirect to avoid useNavigation in server component
  }

  return (
    <main className="text-white">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-lg font-semibold">Trener</h1>
        <div className="text-sm text-white/60">Czat z trenerem • Panel</div>
      </div>

      <section className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
        {isAdmin ? (
          <div className="mb-4 rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white/80">
            Jesteś administratorem — ten widok jest dla klientów. Przejdź do <Link href="/admin" className="text-fuchsia-300 hover:text-fuchsia-200 underline">panelu admina</Link>.
          </div>
        ) : null}

        <h2 className="mb-3 text-sm font-semibold">Czat z trenerem</h2>
        <div className="mb-4 max-h-[50vh] space-y-2 overflow-auto rounded-xl border border-white/10 bg-white/5 p-3">
          {rows.map((r: DbRecord<Message>) => (
            <div key={r.id} className={`flex ${(r.payload.from === 'user') ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] rounded-xl p-2 text-sm ${(r.payload.from === 'user') ? 'bg-gradient-to-br from-fuchsia-600 to-violet-600' : 'bg-white/10'}`}>
                {r.payload.text}
              </div>
            </div>
          ))}
        </div>

        <form
          action={async (formData: FormData) => {
            'use server';
            await sendMessage(undefined, formData);
          }}
          className="flex gap-2"
        >
          <input name="text" placeholder="Napisz wiadomość..." className="flex-1 rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
          <button className="rounded-xl bg-gradient-to-br from-fuchsia-600 to-violet-600 px-4 py-2 text-white">Wyślij</button>
        </form>
      </section>
    </main>
  );
}


