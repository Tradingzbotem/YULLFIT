'use client';

import { useFormStatus } from 'react-dom';
import { adminSetChatPermissionAction } from '@/lib/admin/actions';
import type { LandingCopy } from '@/lib/landing-copy';

type Copy = LandingCopy['panel']['chatAccess'];

function ChatToggleSubmit({ enabled, copy }: { enabled: boolean; copy: Copy }) {
  const { pending } = useFormStatus();
  return (
    <label className={`flex items-start justify-between gap-4 ${pending ? 'pointer-events-none opacity-70' : 'cursor-pointer'}`}>
      <span className="min-w-0">
        <span className="block text-[0.9375rem] font-semibold text-[#2f312f]">{copy.permissionLabel}</span>
        <span className="mt-1 block text-[0.8125rem] leading-relaxed text-[#5a6458]">{copy.permissionHint}</span>
        <span className="mt-2 block text-[0.75rem] font-medium tracking-[0.01em] text-[#3f423e]">
          {enabled ? copy.statusOn : copy.statusOff}
        </span>
      </span>
      <span className="relative mt-0.5 inline-flex shrink-0">
        <input
          type="checkbox"
          name="enabled"
          value="1"
          defaultChecked={enabled}
          disabled={pending}
          onChange={(event) => event.currentTarget.form?.requestSubmit()}
          className="peer sr-only"
        />
        <span
          className="relative h-7 w-12 rounded-full bg-[#c5cbc3] transition-colors after:absolute after:left-[3px] after:top-[3px] after:h-[22px] after:w-[22px] after:rounded-full after:bg-white after:shadow-[0_1px_3px_rgba(47,49,47,0.28)] after:transition-transform peer-checked:bg-[#3f423e] peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-[#3f423e]/35 peer-focus-visible:ring-offset-2"
          aria-hidden
        />
      </span>
    </label>
  );
}

export default function ClientChatPermissionToggle({
  clientEmail,
  enabled,
  copy,
}: {
  clientEmail: string;
  enabled: boolean;
  copy: Copy;
}) {
  return (
    <form action={adminSetChatPermissionAction} className="mt-4 rounded-[16px] border border-[rgba(55,58,54,0.12)] bg-white/70 px-4 py-3">
      <input type="hidden" name="clientEmail" value={clientEmail} />
      <ChatToggleSubmit key={`${clientEmail}-${enabled ? '1' : '0'}`} enabled={enabled} copy={copy} />
    </form>
  );
}
