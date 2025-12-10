'use client';
import React, { useMemo, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { saveNote } from '@/app/(client)/konto/actions/journal';

function formatYmd(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function buildMonth(year: number, monthIndex0: number) {
  const first = new Date(Date.UTC(year, monthIndex0, 1));
  const firstDow = (first.getUTCDay() + 6) % 7; // make Monday=0
  const daysInMonth = new Date(Date.UTC(year, monthIndex0 + 1, 0)).getUTCDate();
  const cells: Array<{ day?: number; date?: string }> = [];
  for (let i = 0; i < firstDow; i++) cells.push({});
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(Date.UTC(year, monthIndex0, d));
    cells.push({ day: d, date: formatYmd(date) });
  }
  return { cells, daysInMonth, firstDow };
}

function SubmitBtn() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className="mt-3 rounded-xl bg-gradient-to-br from-fuchsia-600 to-violet-600 px-4 py-2 text-white disabled:opacity-60"
      disabled={pending}
    >
      {pending ? 'Zapisywanie…' : 'Zapisz'}
    </button>
  );
}

export default function JournalPage() {
  const now = new Date();
  const [cursor, setCursor] = useState(new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)));
  const [openDate, setOpenDate] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');
  const [notes, setNotes] = useState<Record<string, string>>({});

  const y = cursor.getUTCFullYear();
  const m0 = cursor.getUTCMonth();
  const { cells } = useMemo(() => buildMonth(y, m0), [y, m0]);

  const onOpen = async (date?: string) => {
    if (!date) return;
    setOpenDate(date);
    setNoteText(notes[date] ?? '');
  };

  const onSubmit = async (formData: FormData) => {
    const result = await saveNote(undefined, formData);
    if ((result as { ok?: boolean })?.ok) {
      const date = String(formData.get('date'));
      const text = String(formData.get('text') ?? '');
      setNotes((prev) => ({ ...prev, [date]: text }));
      setOpenDate(null);
    }
  };

  return (
    <main className="text-white">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">Dziennik</h1>
          <p className="text-white/60 text-sm">Miesięczny kalendarz i notatki</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
            onClick={() => setCursor(new Date(Date.UTC(y, m0 - 1, 1)))}
          >
            ◀ Poprzedni
          </button>
          <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm">
            {y}-{String(m0 + 1).padStart(2, '0')}
          </div>
          <button
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
            onClick={() => setCursor(new Date(Date.UTC(y, m0 + 1, 1)))}
          >
            Następny ▶
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'].map((d) => (
          <div key={d} className="text-center text-xs text-white/60">
            {d}
          </div>
        ))}
        {cells.map((c, idx) => (
          <button
            key={idx}
            className={`aspect-square rounded-xl border border-white/10 bg-white/5 p-2 text-left text-sm hover:bg-white/10 ${c.day ? '' : 'opacity-30'}`}
            onClick={() => onOpen(c.date)}
            disabled={!c.day}
          >
            {c.day && (
              <div className="flex h-full flex-col">
                <div className="text-white/80">{c.day}</div>
                <div className="mt-1 line-clamp-3 text-xs text-white/60">
                  {notes[c.date!] ?? ''}
                </div>
              </div>
            )}
          </button>
        ))}
      </div>

      {openDate && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" role="dialog" aria-modal>
          <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-semibold">Notatka • {openDate}</h2>
              <button className="text-white/70" onClick={() => setOpenDate(null)} aria-label="Zamknij">
                ✕
              </button>
            </div>
            <form action={onSubmit}>
              <input type="hidden" name="date" value={openDate} />
              <textarea
                name="text"
                rows={6}
                className="w-full resize-none rounded-xl border border-white/10 bg-white/10 p-3 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
                placeholder="Twoja notatka..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
              />
              <SubmitBtn />
            </form>
          </div>
        </div>
      )}
    </main>
  );
}


