'use client';

import { useFormStatus } from 'react-dom';
import { adminDeleteClientChatMessage } from '@/lib/admin/actions';

function DeleteSubmit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-full px-2 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.06em] text-[#9a3f32]/80 hover:bg-[#c45c4a]/8 disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? 'Usuwam…' : 'Usuń'}
    </button>
  );
}

export default function AdminDeleteClientMessageButton({
  clientEmail,
  messageId,
}: {
  clientEmail: string;
  messageId: string;
}) {
  return (
    <form
      action={adminDeleteClientChatMessage}
      onSubmit={(event) => {
        if (!window.confirm('Usunąć tę wiadomość od klientki?')) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="clientEmail" value={clientEmail} />
      <input type="hidden" name="messageId" value={messageId} />
      <DeleteSubmit />
    </form>
  );
}
