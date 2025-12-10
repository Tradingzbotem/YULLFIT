"use client";
import React, { useState } from 'react';
import MetricCard from './MetricCard';

type Message = { id: string; title: string; body: string; pinned?: boolean };

export default function CoachInbox() {
  const [msgs, setMsgs] = useState<Message[]>([
    { id: '1', title: 'Witamy!', body: 'Cieszę się, że zaczynasz. Pytania? Napisz śmiało.' },
    { id: '2', title: 'Technika przysiadu', body: 'Zwróć uwagę na neutralny kręgosłup.' },
  ]);

  const togglePin = (id: string) => setMsgs((arr) => arr.map((m) => (m.id === id ? { ...m, pinned: !m.pinned } : m)));

  return (
    <MetricCard title="Trener" value={`${msgs.length} wiadomości`}>
      <ul className="mt-2 space-y-2 text-sm">
        {msgs.map((m) => (
          <li key={m.id} className={`rounded-xl border border-white/10 bg-white/5 p-3 ${m.pinned ? 'ring-1 ring-fuchsia-400/40' : ''}`}>
            <div className="mb-1 flex items-center justify-between">
              <p className="font-medium text-white">{m.title}</p>
              <button onClick={() => togglePin(m.id)} className="text-xs text-white/60 hover:text-white">{m.pinned ? 'Odepnij' : 'Przypnij'}</button>
            </div>
            <p className="text-white/70">{m.body}</p>
          </li>
        ))}
      </ul>
    </MetricCard>
  );
}


