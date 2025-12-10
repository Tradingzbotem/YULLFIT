// CLIENT NOTICE: banner with latest admin note for the client
"use client";
import React, { useEffect, useState } from "react";

type Notice = {
  id: string;
  date: string; // ISO
  title?: string | null;
  content: string;
  author?: string | null;
};

export default function ClientImportantNote() {
  const [notice, setNotice] = useState<Notice | null>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("/api/client/me/notice", { cache: "no-store" })
      .then((r) => r.json())
      .then((data: { ok: boolean; notice?: Notice }) => {
        if (!alive) return;
        if (data?.ok && data.notice) setNotice(data.notice);
      })
      .catch(() => {
        // CLIENT NOTICE: swallow errors; do not disrupt dashboard
        console.warn("[ClientImportantNote] Nie udało się pobrać notatki.");
      });
    return () => {
      alive = false;
    };
  }, []);

  if (hidden || !notice) return null;

  const dateStr = (() => {
    try {
      const d = new Date(notice.date);
      if (Number.isNaN(d.getTime())) return notice.date.slice(0, 10);
      return d.toISOString().slice(0, 10);
    } catch {
      return notice.date.slice(0, 10);
    }
  })();

  return (
    <div
      className="mb-4 rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-700/30 to-fuchsia-700/30 p-4 shadow-[0_0_30px_-10px_rgba(168,85,247,0.6)]"
      aria-live="polite"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            {notice.title ? (
              <strong className="text-sm tracking-tight text-white">{notice.title}</strong>
            ) : (
              <strong className="text-sm tracking-tight text-white">Ważna notatka</strong>
            )}
            <span className="text-[11px] text-white/70">{dateStr}</span>
          </div>
          <div className="mt-1 whitespace-pre-wrap text-sm text-white/90">
            {notice.content}
          </div>
          {notice.author && (
            <div className="mt-2 inline-flex items-center gap-2 text-[11px] text-white/70">
              <span className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5">od trenera</span>
              <span>{notice.author}</span>
            </div>
          )}
        </div>
        <button
          type="button"
          className="shrink-0 rounded-md px-2 py-1 text-sm text-white/70 hover:bg-white/10"
          onClick={() => setHidden(true)}
          aria-label="Ukryj notatkę"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

