"use client";

import React from "react";
import ModuleQuiz from "@/components/learning/ModuleQuiz";

type PageProps = { params: Promise<{ moduleId: string }>; searchParams?: Promise<{ lang?: string }> };

export default function ModuleQuizPage(props: PageProps) {
  // Read params/searchParams on client to keep page a client component (for modal)
  const [moduleId, setModuleId] = React.useState<string>("");
  const [lang, setLang] = React.useState<"pl" | "en" | "ru">("pl");
  const [checking, setChecking] = React.useState(true);
  const [needsConfirm, setNeedsConfirm] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      const p = await props.params;
      const sp = await (props.searchParams ?? Promise.resolve({} as { lang?: string }));
      const langQ = (sp?.lang?.toLowerCase?.() as "pl" | "en" | "ru" | undefined) ?? "pl";
      setModuleId(p.moduleId);
      setLang(langQ);

      // Check progress
      try {
        const res = await fetch(`/api/modules/${encodeURIComponent(p.moduleId)}/progress`, { cache: "no-store" });
        const data = await res.json();
        if (!data?.ok || !data?.progress?.confirmedReadAt) {
          setNeedsConfirm(true);
        }
      } catch {
        setNeedsConfirm(true);
      } finally {
        setChecking(false);
      }
    })();
  }, []);

  async function confirmFromModal() {
    setSubmitting(true);
    try {
      await fetch(`/api/modules/${encodeURIComponent(moduleId)}/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'confirm', viaModal: true }),
      });
      setNeedsConfirm(false);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">Quiz</h1>

      {checking ? (
        <div className="mt-6 h-20 rounded-xl border border-white/10 bg-white/5 animate-pulse" />
      ) : (
        <ModuleQuiz moduleId={moduleId} lang={lang} />
      )}

      {needsConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-white p-6 text-black">
            <h2 className="text-lg font-semibold">Potwierdź</h2>
            <p className="mt-2 text-sm text-black/70">Potwierdź, że zapoznałeś(-aś) się z materiałem modułu, aby przejść do quizu.</p>
            <div className="mt-4 flex justify-end gap-2">
              <a href={`/konto/modules/${encodeURIComponent(moduleId)}?lang=${lang}`} className="rounded-xl border border-neutral-300 px-3 py-2 text-sm">Wróć do treści</a>
              <button onClick={confirmFromModal} disabled={submitting} className="rounded-xl bg-violet-600 px-3 py-2 text-sm text-white disabled:opacity-60">Potwierdzam</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


