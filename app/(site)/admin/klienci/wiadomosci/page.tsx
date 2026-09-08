import Link from 'next/link';
import AdminChatSection from '@/components/admin/AdminChatSection';
import AdminClientTabs from '@/components/admin/AdminClientTabs';
import ClientListSidebar from '@/components/admin/ClientListSidebar';
import { adminMarkClientChatRead } from '@/lib/admin/actions';
import { loadAdminPageContext } from '@/lib/admin/context';
import { ADMIN_CLIENT_CHAT_PATH } from '@/lib/admin/paths';

export default async function AdminClientMessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ client?: string; lang?: string; month?: string }>;
}) {
  const ctx = await loadAdminPageContext(await searchParams);
  if (ctx.selectedEmail) {
    await adminMarkClientChatRead(ctx.selectedEmail);
  }

  return (
    <div className="space-y-4">
      {ctx.selectedEmail ? (
        <div className="hidden md:block">
          <AdminClientTabs clients={ctx.clients} selected={ctx.selectedEmail} month={ctx.monthParam} />
        </div>
      ) : null}

      <div className={`admin-messenger ${ctx.client ? 'is-open' : ''}`}>
        <div className="admin-messenger__list">
          <ClientListSidebar
            clients={ctx.clients}
            selected={ctx.selectedEmail}
            month={ctx.monthParam}
            basePath={ADMIN_CLIENT_CHAT_PATH}
          />
        </div>
        <div className="admin-messenger__thread min-w-0">
          {ctx.client ? (
            <>
              <Link
                href={ADMIN_CLIENT_CHAT_PATH}
                className="mb-3 inline-flex min-h-11 items-center rounded-full border border-white/18 px-3 text-[0.75rem] font-semibold text-white/90 md:hidden"
              >
                Wszystkie rozmowy
              </Link>
              <AdminChatSection
                clientEmail={ctx.client.email}
                chat={ctx.client.chat}
                lang={ctx.lang}
                copy={{
                  coachStatus: ctx.copy.coachStatus,
                  emptyCoach: ctx.copy.emptyCoach,
                  coachName: ctx.client.name || ctx.copy.coachName,
                  messagePlaceholder: ctx.copy.messagePlaceholder,
                  send: ctx.copy.send,
                }}
              />
            </>
          ) : (
            <section className="landing-help-card hidden rounded-[24px] border p-5 md:block">
              <h2 className="text-[1rem] font-semibold text-white">Wiadomości klientki</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/75">
                Wybierz osobę z listy, żeby zobaczyć czat i odpisać.
              </p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
