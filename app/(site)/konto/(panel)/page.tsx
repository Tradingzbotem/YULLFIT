import { getLandingCopy } from '@/lib/landing-copy';
import { parseLandingLang } from '@/lib/landing-locale';
import PanelHome from '@/components/panel/PanelHome';
import {
  getCanChatWithYuliia,
  getPanelHeaderUser,
  getPanelHomePreview,
  getPanelSnapshot,
  getPanelTrainingNotices,
  getUnreadCoachMessage,
} from '@/app/(site)/konto/actions';

export default async function KontoPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const sp = await searchParams;
  const lang = parseLandingLang(sp.lang);
  const copy = getLandingCopy(lang).panel;
  const [data, notices, unreadCoachMessage, canChatWithYuliia, headerUser, preview] = await Promise.all([
    getPanelSnapshot(),
    getPanelTrainingNotices(),
    getUnreadCoachMessage(),
    getCanChatWithYuliia(),
    getPanelHeaderUser(),
    getPanelHomePreview(),
  ]);

  return (
    <PanelHome
      lang={lang}
      copy={copy}
      data={data}
      preview={preview}
      availableSlots={notices.availableSlots}
      unreadCoachMessage={unreadCoachMessage}
      canChatWithYuliia={canChatWithYuliia}
      isAdmin={Boolean(headerUser?.isAdmin)}
    />
  );
}
