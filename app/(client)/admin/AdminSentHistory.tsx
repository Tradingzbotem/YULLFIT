import type { DbRecord } from '@/lib/db';
import type { Message, TrainingPlan } from '@/lib/schemas/konto';

type Props = {
  chat: Array<DbRecord<Message>>;
  trainings: Array<DbRecord<TrainingPlan>>;
};

export default function AdminSentHistory({ chat, trainings }: Props) {
  const coachMsgs = chat.filter((r) => r.payload.from === 'coach');
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <h2 className="mb-2 text-sm font-semibold">Historia wysłanych</h2>
      {coachMsgs.length === 0 && trainings.length === 0 ? (
        <p className="text-sm text-white/60">Brak wysłanych pozycji</p>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div>
            <h3 className="mb-2 text-xs uppercase tracking-wide text-white/50">Wiadomości (trener → klient)</h3>
            <ul className="space-y-2 text-sm text-white/80 max-h-[28vh] overflow-auto pr-1">
              {coachMsgs.map((r) => (
                <li key={r.id} className="rounded-xl border border-white/10 bg-gradient-to-br from-fuchsia-600/60 to-violet-600/60 p-2">
                  <div className="text-xs text-white/70">{r.date}</div>
                  <div>{r.payload.text}</div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-2 text-xs uppercase tracking-wide text-white/50">Plany treningowe</h3>
            <ul className="space-y-2 text-sm text-white/80 max-h-[28vh] overflow-auto pr-1">
              {trainings.map((t) => (
                <li key={t.id} className="rounded-xl border border-white/10 bg-white/5 p-2">
                  <div className="text-xs text-white/70">{t.date}</div>
                  <div>Plan: {t.payload.title}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}


