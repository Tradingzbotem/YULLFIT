'use client';

import { useCallback, useRef } from 'react';

export default function MessageSendBox({ action }: { action: (formData: FormData) => Promise<void> }) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const onKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const isMac = navigator.platform.toLowerCase().includes('mac');
    const pressed = (isMac ? e.metaKey : e.ctrlKey) && e.key === 'Enter';
    if (pressed) {
      e.preventDefault();
      // Submit the form programmatically
      formRef.current?.requestSubmit();
    }
  }, []);
  return (
    <form ref={formRef} action={action} className="mt-3 flex flex-col gap-2">
      <textarea
        name="text"
        placeholder="Twoja wiadomość do klienta… (Ctrl/Cmd+Enter — wyślij)"
        onKeyDown={onKeyDown}
        className="min-h-24 rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
      />
      <button className="self-start rounded-xl bg-gradient-to-br from-fuchsia-600 to-violet-600 px-4 py-2 text-white">Wyślij</button>
    </form>
  );
}


