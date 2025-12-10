// ADMIN OVERVIEW: Client profile summary card
"use client";
import React from "react";

type Props = {
  email: string;
  name?: string | null;
  registeredAt: string; // ISO
  about?: string | null;
};

export default function ClientSummaryCard({ email, name, registeredAt, about }: Props) {
  const date = new Date(registeredAt);
  const dateStr = isNaN(date.getTime()) ? registeredAt : date.toLocaleDateString();
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <h3 className="text-sm font-semibold mb-3">Profil</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-white/60">Email</span>
            <span className="text-white/90">{email}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white/60">Imię</span>
            <span className="text-white/90">{name || '-'}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white/60">Rejestracja</span>
            <span className="text-white/90">{dateStr}</span>
          </div>
        </div>
        <div className="text-sm">
          <div className="text-white/60 mb-1">O sobie / doświadczenie</div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-3 text-white/80 min-h-16">
            {about && about.trim().length > 0 ? about : <span className="text-white/50">brak opisu</span>}
          </div>
        </div>
      </div>
    </section>
  );
}



