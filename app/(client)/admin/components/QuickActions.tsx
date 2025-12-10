import { adminAddNote, adminAddWater, coachPushPlan, adminSetCertificateUnlock } from '@/app/(client)/konto/actions/trainer';

export type QuickActionsProps = {
  selectedClient: { id: string; email: string } | null;
  onSaved?: () => void | Promise<void>;
};

export default function QuickActions({ selectedClient, onSaved }: QuickActionsProps) {
  return (
    <section className="rounded-2xl border border-white/5 bg-gradient-to-b from-white/5 to-white/[0.03] p-4">
      <h2 className="mb-2 text-sm font-semibold text-white/90">Szybkie akcje</h2>

      <form
        action={async (formData: FormData) => {
          'use server';
          if (selectedClient?.email) formData.set('clientEmail', selectedClient.email);
          if (selectedClient?.id) formData.set('clientId', selectedClient.id);
          await adminAddWater(undefined as unknown as never, formData);
          if (onSaved) await onSaved();
        }}
        className="flex flex-col gap-2"
      >
        <label className="text-xs text-white/60">Dodaj wodę</label>
        <input name="date" type="date" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
        <input name="ml" type="number" placeholder="ml" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
        <button className="self-start rounded-xl bg-white/10 px-3 py-2 text-sm text-white/80 hover:bg-white/15">Zapisz</button>
      </form>

      <form
        action={async (formData: FormData) => {
          'use server';
          if (selectedClient?.email) formData.set('clientEmail', selectedClient.email);
          if (selectedClient?.id) formData.set('clientId', selectedClient.id);
          await adminSetCertificateUnlock(undefined as unknown as never, formData);
          if (onSaved) await onSaved();
        }}
        className="mt-4 flex flex-col gap-2"
      >
        <label className="text-xs text-white/60">Certyfikat</label>
        <select name="unlocked" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white">
          <option value="true">Odblokuj dostęp</option>
          <option value="false">Zablokuj dostęp</option>
        </select>
        <button className="self-start rounded-xl bg-white/10 px-3 py-2 text-sm text-white/80 hover:bg-white/15">Zapisz</button>
      </form>

      <form
        action={async (formData: FormData) => {
          'use server';
          if (selectedClient?.email) formData.set('clientEmail', selectedClient.email);
          if (selectedClient?.id) formData.set('clientId', selectedClient.id);
          await adminAddNote(undefined as unknown as never, formData);
          if (onSaved) await onSaved();
        }}
        className="mt-4 flex flex-col gap-2"
      >
        <label className="text-xs text-white/60">Dodaj notatkę</label>
        <input name="date" type="date" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
        <textarea name="text" placeholder="Treść" className="min-h-20 rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
        <button className="self-start rounded-xl bg-white/10 px-3 py-2 text-sm text-white/80 hover:bg-white/15">Zapisz</button>
      </form>

      <form
        action={async (formData: FormData) => {
          'use server';
          if (selectedClient?.email) formData.set('clientEmail', selectedClient.email);
          if (selectedClient?.id) formData.set('clientId', selectedClient.id);
          await coachPushPlan(formData);
          if (onSaved) await onSaved();
        }}
        className="mt-4 flex flex-col gap-2"
      >
        <label className="text-xs text-white/60">Prześlij plan treningowy</label>
        <textarea name="json" placeholder='{"id":"plan_1","date":"2025-01-01","title":"Plan","blocks":[{"name":"Przysiad","sets":5,"reps":"5"}]}' className="min-h-28 rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
        <button className="self-start rounded-xl bg-white/10 px-3 py-2 text-sm text-white/80 hover:bg-white/15">Wyślij plan</button>
      </form>
    </section>
  );
}


