'use client';
import { useEffect, useMemo, useRef, useTransition } from 'react';
import type { DbRecord } from '@/lib/db';
import type { Message } from '@/lib/schemas/konto';
import { adminMarkThreadRead } from '@/app/(client)/admin/actions';

type Props = {
  clientEmail: string;
  chat: DbRecord<Message>[];
};

export default function AdminChatThread({ clientEmail, chat }: Props) {
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const [isPending, startTransition] = useTransition();

  // Najnowsze id (zakładamy, że chat jest posortowany DESC po dacie/id)
  const latestId = useMemo(() => chat[0]?.id, [chat]);

  // Auto-scroll na dół po mount i po zmianie chat
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'instant', block: 'end' as ScrollLogicalPosition });
  }, [chat.length]);

  // Auto-oznacz jako przeczytane po wejściu / aktualizacji latestId
  useEffect(() => {
    if (!clientEmail || !latestId) return;
    const fd = new FormData();
    fd.set('clientEmail', clientEmail);
    fd.set('latestId', latestId);
    startTransition(() => adminMarkThreadRead(fd));
  }, [clientEmail, latestId]);

  return (
    <div className="max-h-[40vh] overflow-auto space-y-2">
      {[...chat].reverse().map((r) => (
        <div key={r.id} className={`flex ${r.payload.from === 'user' ? 'justify-start' : 'justify-end'}`}>
          <div className={`max-w-[75%] rounded-xl p-2 text-sm ${r.payload.from === 'user' ? 'bg-white/10' : 'bg-gradient-to-br from-fuchsia-600 to-violet-600'}`}>
            {r.payload.text}
          </div>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
}


