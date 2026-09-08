import type { ReactNode } from 'react';
import { CheckCheck, FileText } from 'lucide-react';
import type { ChatAttachment } from '@/lib/schemas/konto';
import type { LandingLang } from '@/lib/landing-locale';
import { getChatAttachCopy } from '@/lib/chat-attach-copy';
import { formatChatTime } from '@/components/chat/format-chat-time';

export default function CoachChatBubble({
  from,
  text,
  attachment,
  createdAt,
  lang,
  showTicks,
  extra,
}: {
  from: 'user' | 'coach';
  text: string;
  attachment?: ChatAttachment;
  createdAt?: string;
  lang: LandingLang;
  showTicks?: boolean;
  extra?: ReactNode;
}) {
  const mine = from === 'user';
  const time = formatChatTime(createdAt, lang);
  const attachCopy = getChatAttachCopy(lang);

  return (
    <li className={`coach-chat-row ${mine ? 'coach-chat-row--mine' : 'coach-chat-row--theirs'}`}>
      <div
        className={`coach-chat-bubble ${mine ? 'coach-chat-bubble--mine' : 'coach-chat-bubble--theirs'}${
          attachment?.kind === 'image' ? ' coach-chat-bubble--media' : ''
        }`}
      >
        {attachment?.kind === 'image' ? (
          <a href={attachment.url} target="_blank" rel="noreferrer" className="coach-chat-attach-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={attachment.url} alt={attachment.name || attachCopy.image} />
          </a>
        ) : null}
        {attachment && attachment.kind !== 'image' ? (
          <a href={attachment.url} download={attachment.name} className="coach-chat-attach-file">
            <FileText size={18} strokeWidth={2} aria-hidden />
            <span>
              <strong>{attachment.name}</strong>
              <small>{attachCopy.document}</small>
            </span>
          </a>
        ) : null}
        {text ? <p className="coach-chat-bubble__text">{text}</p> : null}
        <div className="coach-chat-bubble__meta">
          {time ? <time dateTime={createdAt}>{time}</time> : null}
          {mine && showTicks ? (
            <CheckCheck className="coach-chat-ticks" size={13} strokeWidth={2.2} aria-hidden />
          ) : null}
        </div>
      </div>
      {extra ? <div className="coach-chat-bubble__extra">{extra}</div> : null}
    </li>
  );
}
