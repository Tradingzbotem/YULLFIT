'use client';

import { useFormStatus } from 'react-dom';
import { adminSetBookingPermissionAction } from '@/lib/admin/actions';
import type { LandingCopy } from '@/lib/landing-copy';

type Copy = LandingCopy['panel']['booking'];

function ToggleSubmit({ enabled, copy }: { enabled: boolean; copy: Copy }) {
  const { pending } = useFormStatus();
  return (
    <label className={`flex cursor-pointer items-start gap-3 ${pending ? 'opacity-70' : ''}`}>
      <input
        type="checkbox"
        name="enabled"
        value="1"
        defaultChecked={enabled}
        disabled={pending}
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
        className="mt-1 h-4 w-4 accent-[#3f423e]"
      />
      <span>
        <span className="block text-[0.9375rem] font-semibold text-[#2f312f]">{copy.permissionLabel}</span>
        <span className="mt-1 block text-[0.8125rem] leading-relaxed text-[#5a6458]">{copy.permissionHint}</span>
      </span>
    </label>
  );
}

export default function ClientBookingPermissionToggle({
  clientEmail,
  enabled,
  copy,
}: {
  clientEmail: string;
  enabled: boolean;
  copy: Copy;
}) {
  return (
    <form action={adminSetBookingPermissionAction} className="mt-4 rounded-[16px] border border-[rgba(55,58,54,0.12)] bg-white/70 px-4 py-3">
      <input type="hidden" name="clientEmail" value={clientEmail} />
      <ToggleSubmit key={`${clientEmail}-${enabled ? '1' : '0'}`} enabled={enabled} copy={copy} />
    </form>
  );
}
