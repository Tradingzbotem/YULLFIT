import Image from 'next/image';
import type { ReactNode } from 'react';
import type { DbRecord } from '@/lib/db';
import type { Message } from '@/lib/schemas/konto';
import type { LandingLang } from '@/lib/landing-locale';
import CoachChatBubble from '@/components/chat/CoachChatBubble';
import CoachChatComposer from '@/components/chat/CoachChatComposer';
import CoachChatScroll from '@/components/chat/CoachChatScroll';
import { formatChatDay } from '@/components/chat/format-chat-time';

export type CoachChatCopy = {
  coachName: string;
  coachStatus: string;
  emptyCoach: string;
  messagePlaceholder: string;
  send: string;
};

export default function CoachChatPanel({
  messages,
  lang,
  copy,
  formAction,
  hiddenFields,
  inputId,
  showTicks = true,
  headerExtra,
  renderMessageExtra,
}: {
  messages: DbRecord<Message>[];
  lang: LandingLang;
  copy: CoachChatCopy;
  formAction: (formData: FormData) => void | Promise<void>;
  hiddenFields?: ReactNode;
  inputId: string;
  showTicks?: boolean;
  headerExtra?: ReactNode;
  renderMessageExtra?: (row: DbRecord<Message>) => ReactNode;
}) {
  return (
    <section className="coach-chat-panel" aria-label={copy.coachName}>
      <header className="coach-chat-header">
        <div className="coach-chat-header__person">
          <span className="coach-chat-avatar">
            <Image
              src="/photos/hero.png"
              alt={copy.coachName}
              fill
              sizes="44px"
              className="object-cover object-[center_18%]"
            />
          </span>
          <div className="min-w-0">
            <p className="coach-chat-header__name">{copy.coachName}</p>
            <p className="coach-chat-header__status">
              <span className="coach-chat-online" aria-hidden />
              {copy.coachStatus}
            </p>
          </div>
        </div>
        {headerExtra}
      </header>

      <CoachChatScroll>
        {messages.length === 0 ? (
          <p className="coach-chat-empty">{copy.emptyCoach}</p>
        ) : (
          <ul className="coach-chat-list">
            {messages.map((row, index) => {
              const prev = messages[index - 1];
              const showDay = !prev || prev.date !== row.date;
              return (
                <CoachChatDayGroup
                  key={row.id}
                  showDay={showDay}
                  dayLabel={formatChatDay(row.date || row.payload.date, lang)}
                >
                  <CoachChatBubble
                    from={row.payload.from}
                    text={row.payload.text}
                    attachment={row.payload.attachment}
                    createdAt={row.created_at}
                    lang={lang}
                    showTicks={showTicks}
                    extra={renderMessageExtra?.(row)}
                  />
                </CoachChatDayGroup>
              );
            })}
          </ul>
        )}
      </CoachChatScroll>

      <CoachChatComposer
        action={formAction}
        hiddenFields={hiddenFields}
        inputId={inputId}
        placeholder={copy.messagePlaceholder}
        sendLabel={copy.send}
        lang={lang}
      />
    </section>
  );
}

function CoachChatDayGroup({
  showDay,
  dayLabel,
  children,
}: {
  showDay: boolean;
  dayLabel: string;
  children: ReactNode;
}) {
  return (
    <>
      {showDay && dayLabel ? <li className="coach-chat-day">{dayLabel}</li> : null}
      {children}
    </>
  );
}
