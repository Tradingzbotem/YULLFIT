'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { adminDeleteUserAction, type AdminDeleteUserState } from '@/lib/admin/actions';

const initialState: AdminDeleteUserState = { ok: false };

const ERRORS: Record<string, string> = {
  missing: 'Nie wybrano klientki do usunięcia.',
  forbidden: 'Tego konta nie można usunąć.',
  delete: 'Nie udało się usunąć konta. Spróbuj ponownie.',
};

function DeleteSubmit({ variant }: { variant: 'form' | 'dark' }) {
  const { pending } = useFormStatus();
  const className =
    variant === 'dark'
      ? 'inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[#e8a090]/45 px-4 py-2.5 text-[0.8125rem] font-semibold text-[#f0c4ba] hover:bg-white/8 disabled:cursor-wait disabled:opacity-70 sm:w-auto'
      : 'inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[#c45c4a]/35 bg-white/70 px-4 py-2.5 text-[0.8125rem] font-semibold text-[#9a3f32] hover:bg-[#c45c4a]/8 disabled:cursor-wait disabled:opacity-70 sm:w-auto';

  return (
    <button type="submit" disabled={pending} className={className}>
      {pending ? 'Usuwam…' : 'Usuń konto klientki'}
    </button>
  );
}

export default function AdminDeleteClientButton({
  clientEmail,
  clientName,
  variant = 'form',
}: {
  clientEmail: string;
  clientName?: string | null;
  variant?: 'form' | 'dark';
}) {
  const [state, formAction] = useActionState(adminDeleteUserAction, initialState);
  const label = clientName?.trim() || clientEmail;

  return (
    <form
      action={formAction}
      className={variant === 'form' ? 'mt-4' : ''}
      onSubmit={(event) => {
        if (
          !window.confirm(
            `Usunąć konto „${label}”? Tej operacji nie da się cofnąć. Znikną dane, wiadomości i rezerwacje tej klientki.`,
          )
        ) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="clientEmail" value={clientEmail} />
      <DeleteSubmit variant={variant} />
      {state.error ? (
        <p className={`mt-2 text-[0.8125rem] ${variant === 'dark' ? 'text-[#f0c4ba]' : 'text-[#9a3f32]'}`}>
          {ERRORS[state.error] ?? ERRORS.delete}
        </p>
      ) : null}
    </form>
  );
}
