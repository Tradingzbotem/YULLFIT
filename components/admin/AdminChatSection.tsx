import type { DbRecord } from '@/lib/db';
import type { Message } from '@/lib/schemas/konto';
import type { LandingLang } from '@/lib/landing-locale';
import CoachChatPanel from '@/components/chat/CoachChatPanel';
import { adminSendChatMessage } from '@/lib/admin/actions';
import AdminDeleteClientMessageButton from '@/components/admin/AdminDeleteClientMessageButton';

export default function AdminChatSection({
  clientEmail,
  chat,
  lang,
  copy,
}: {
  clientEmail: string;
  chat: DbRecord<Message>[];
  lang: LandingLang;
  copy: {
    coachStatus: string;
    emptyCoach: string;
    coachName: string;
    messagePlaceholder: string;
    send: string;
  };
}) {
  const messages = [...chat].reverse();

  return (
    <CoachChatPanel
      messages={messages}
      lang={lang}
      formAction={adminSendChatMessage}
      inputId="admin-chat-text"
      hiddenFields={<input type="hidden" name="clientEmail" value={clientEmail} />}
      copy={{
        coachName: copy.coachName,
        coachStatus: copy.coachStatus,
        emptyCoach: copy.emptyCoach,
        messagePlaceholder: copy.messagePlaceholder,
        send: copy.send,
      }}
      renderMessageExtra={(row) =>
        row.payload.from === 'user' ? (
          <AdminDeleteClientMessageButton clientEmail={clientEmail} messageId={row.id} />
        ) : null
      }
    />
  );
}
