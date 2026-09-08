'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export default function CoachChatScroll({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  return (
    <div ref={ref} className="coach-chat-thread">
      {children}
    </div>
  );
}
