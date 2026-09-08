import { getLandingCopy } from '@/lib/landing-copy';
import { parseLandingLang } from '@/lib/landing-locale';
import CoachChatPanel from '@/components/chat/CoachChatPanel';
import MarkCoachChatSeen from '@/components/panel/MarkCoachChatSeen';
import PanelSection from '@/components/panel/PanelSection';
import { getCanChatWithYuliia, listCoachMessages, sendCoachMessage } from '@/app/(site)/konto/actions';

export default async function CoachPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const sp = await searchParams;
  const lang = parseLandingLang(sp.lang);
  const c = getLandingCopy(lang).panel;
  const canChat = await getCanChatWithYuliia();

  if (!canChat) {
    return (
      <PanelSection title={c.nav.coach} hint={c.chatAccess.denied}>
        <p className="text-[0.9375rem] leading-relaxed text-[#2f312f]">{c.chatAccess.denied}</p>
      </PanelSection>
    );
  }

  const rows = await listCoachMessages();
  const messages = [...rows].reverse();

  return (
    <>
      <MarkCoachChatSeen />
      <CoachChatPanel
        messages={messages}
        lang={lang}
        formAction={sendCoachMessage}
        inputId="coach-text"
        copy={{
          coachName: c.coachName,
          coachStatus: c.coachStatus,
          emptyCoach: c.emptyCoach,
          messagePlaceholder: c.messagePlaceholder,
          send: c.send,
        }}
      />
    </>
  );
}
