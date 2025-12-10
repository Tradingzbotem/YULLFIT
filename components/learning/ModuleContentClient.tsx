"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import { SidebarLessons } from "@/components/client/SidebarLessons";

export default function ModuleContentClient({
  moduleId,
  lang,
  title,
  sections,
  children,
}: {
  moduleId: string;
  lang: "pl" | "en" | "ru";
  title?: string;
  sections?: { id: string; title: string; content: string }[];
  children?: React.ReactNode; // tu wstrzykujemy wyrenderowaną treść modułu (HTML)
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [doneSectionIds, setDoneSectionIds] = useState<Set<string>>(new Set());
  const [scrolledToEnd, setScrolledToEnd] = useState(false);
  const [saving, setSaving] = useState(false);

  const getListItems = (html: string) => {
    const matches = Array.from(html.matchAll(/<li>([\s\S]*?)<\/li>/g));
    return matches.map((m) => m[1].trim());
  };

  const sectionsById = useMemo(() => {
    const map = new Map<string, { id: string; title: string; content: string }>();
    (sections ?? []).forEach((s) => map.set(s.id, s));
    return map;
  }, [sections]);

  useEffect(() => {
    if (!sections?.length) return;
    const root = containerRef.current ?? undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (a.boundingClientRect.top < b.boundingClientRect.top ? -1 : 1));
        if (visible[0]) {
          const id = visible[0].target.getAttribute("data-section-id");
          setActiveSectionId(id);
        }
        const done = new Set<string>(doneSectionIds);
        for (const e of entries) {
          if (e.isIntersecting) {
            const id = e.target.getAttribute("data-section-id");
            if (id) done.add(id);
          }
        }
        setDoneSectionIds(done);
      },
      { root, rootMargin: "0px 0px -60% 0px", threshold: [0.25, 0.66, 1] }
    );
    const nodes = Array.from(
      (containerRef.current ?? document).querySelectorAll('[data-section-id]')
    );
    nodes.forEach((n) => obs.observe(n));
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sections?.length]);

  // Observe end sentinel to enable CTA
  useEffect(() => {
    const sentinel = document.getElementById('end-of-content-sentinel');
    if (!sentinel) return;
    const endObs = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          setScrolledToEnd(true);
        }
      }
    }, { root: null, threshold: 0.75 });
    endObs.observe(sentinel);
    return () => endObs.disconnect();
  }, [sections?.length]);

  const onJump = (id: string) => {
    const el = containerRef.current?.querySelector(`[data-section-id="${id}"]`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const renderSection = (s: { id: string; title: string; content: string }) => {
    switch (s.id) {
      case "intro":
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16 mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/5 p-6 leading-relaxed">
              <h2 className="text-2xl font-bold">{s.title}</h2>
              <div className="mt-3 text-white/80" dangerouslySetInnerHTML={{ __html: s.content }} />
            </section>
          </Reveal>
        );
      // Module 2 mappings to rich layouts used in Module 1
      case "major-muscles": { // render like numbered tips (who10)
        const items = getListItems(s.content);
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16">
              <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {items.map((item, idx) => (
                  <div key={idx} className="group rounded-xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 inline-flex h-7 w-7 flex-none items-center justify-center rounded-full bg-violet-500/20 text-violet-300 font-semibold">
                        {idx + 1}
                      </div>
                      <div className="text-white/90" dangerouslySetInnerHTML={{ __html: item }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        );
      }
      case "system-overview":
      case "joints-terms":
      case "injury-prevention": { // render as cards grid (plan-track)
        const items = getListItems(s.content);
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16 mx-auto max-w-4xl">
              <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {items.map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-white/10 bg-white/5 p-4" dangerouslySetInnerHTML={{ __html: item }} />
                ))}
              </div>
            </section>
          </Reveal>
        );
      }
      // Module 3: strength training
      case "progressive-overload": { // use SMART-like intro + cards
        const introMatches = s.content.match(/<p>[\s\S]*?<\/p>/);
        const intro = introMatches ? introMatches[0] : "";
        const items = getListItems(s.content);
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16 mx-auto max-w-4xl">
              <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
              {intro ? <div className="mb-4 rounded-xl border border-white/10 bg-white/5 p-4" dangerouslySetInnerHTML={{ __html: intro }} /> : null}
              <div className="grid gap-4 md:grid-cols-2">
                {items.map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-white/10 bg-white/5 p-4" dangerouslySetInnerHTML={{ __html: item }} />
                ))}
              </div>
            </section>
          </Reveal>
        );
      }
      case "technique-safety": { // ordered guidance as timeline (change)
        const items = getListItems(s.content);
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16 mx-auto max-w-3xl">
              <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
              <ol className="relative border-l border-white/15 pl-6 space-y-6">
                {items.map((item, idx) => (
                  <li key={idx} className="ml-2">
                    <div className="absolute -left-[9px] mt-1 h-4 w-4 rounded-full bg-fuchsia-400/70" />
                    <div className="text-white/90" dangerouslySetInnerHTML={{ __html: item }} />
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>
        );
      }
      case "compound-lifts":
      case "injury-recovery": { // cards grid
        const items = getListItems(s.content);
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16 mx-auto max-w-4xl">
              <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {items.map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-white/10 bg-white/5 p-4" dangerouslySetInnerHTML={{ __html: item }} />
                ))}
              </div>
            </section>
          </Reveal>
        );
      }
      // Module 4: functional training & mobility
      case "what-is-functional":
      case "mobility-flexibility":
      case "core-balance":
      case "assessing-mobility":
      case "intensity": { // intro + cards if list present
        const introMatches = s.content.match(/<p>[\s\S]*?<\/p>/);
        const intro = introMatches ? introMatches[0] : "";
        const items = getListItems(s.content);
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16 mx-auto max-w-4xl">
              <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
              {intro ? <div className="mb-4 rounded-xl border border-white/10 bg-white/5 p-4" dangerouslySetInnerHTML={{ __html: intro }} /> : null}
              {items.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {items.map((item, idx) => (
                    <div key={idx} className="rounded-xl border border-white/10 bg-white/5 p-4" dangerouslySetInnerHTML={{ __html: item }} />
                  ))}
                </div>
              ) : null}
            </section>
          </Reveal>
        );
      }
      case "benefits":
      case "guidelines":
      case "types":
      case "plan":
      case "why-recovery":
      case "strength-endurance":
      case "cardio-tests":
      case "flexibility":
      case "principles":
      case "portion-sizes":
      case "labels":
      case "meal-prep": { // cards grid
        const items = getListItems(s.content);
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16 mx-auto max-w-4xl">
              <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {items.map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-white/10 bg-white/5 p-4" dangerouslySetInnerHTML={{ __html: item }} />
                ))}
              </div>
            </section>
          </Reveal>
        );
      }
      case "movement-patterns": { // numbered grid (who10 style)
        const items = getListItems(s.content);
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16">
              <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {items.map((item, idx) => (
                  <div key={idx} className="group rounded-xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 inline-flex h-7 w-7 flex-none items-center justify-center rounded-full bg-violet-500/20 text-violet-300 font-semibold">
                        {idx + 1}
                      </div>
                      <div className="text-white/90" dangerouslySetInnerHTML={{ __html: item }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        );
      }
      // Module 5/6/7/9/10 ordered sequences
      case "meal-planning":
      case "tracking":
      case "personal-plan": { // timeline (change)
        const items = getListItems(s.content);
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16 mx-auto max-w-3xl">
              <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
              <ol className="relative border-l border-white/15 pl-6 space-y-6">
                {items.map((item, idx) => (
                  <li key={idx} className="ml-2">
                    <div className="absolute -left-[9px] mt-1 h-4 w-4 rounded-full bg-fuchsia-400/70" />
                    <div className="text-white/90" dangerouslySetInnerHTML={{ __html: item }} />
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>
        );
      }
      // Safety sections: pick layout based on list type
      case "safety": {
        const items = getListItems(s.content);
        const isOrdered = /<ol[\s>]/i.test(s.content);
        if (isOrdered) {
          return (
            <Reveal key={s.id}>
              <section id={s.id} data-section-id={s.id} className="scroll-mt-16 mx-auto max-w-3xl">
                <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
                <ol className="relative border-l border-white/15 pl-6 space-y-6">
                  {items.map((item, idx) => (
                    <li key={idx} className="ml-2">
                      <div className="absolute -left-[9px] mt-1 h-4 w-4 rounded-full bg-fuchsia-400/70" />
                      <div className="text-white/90" dangerouslySetInnerHTML={{ __html: item }} />
                    </li>
                  ))}
                </ol>
              </section>
            </Reveal>
          );
        }
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16 mx-auto max-w-4xl">
              <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {items.map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-white/10 bg-white/5 p-4" dangerouslySetInnerHTML={{ __html: item }} />
                ))}
              </div>
            </section>
          </Reveal>
        );
      }
      case "who10": {
        const items = getListItems(s.content);
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16">
              <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {items.map((item, idx) => (
                  <div key={idx} className="group rounded-xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 inline-flex h-7 w-7 flex-none items-center justify-center rounded-full bg-violet-500/20 text-violet-300 font-semibold">
                        {idx + 1}
                      </div>
                      <div className="text-white/90" dangerouslySetInnerHTML={{ __html: item }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        );
      }
      case "change": {
        const items = getListItems(s.content);
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16 mx-auto max-w-3xl">
              <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
              <ol className="relative border-l border-white/15 pl-6 space-y-6">
                {items.map((item, idx) => (
                  <li key={idx} className="ml-2">
                    <div className="absolute -left-[9px] mt-1 h-4 w-4 rounded-full bg-fuchsia-400/70" />
                    <div className="text-white/90" dangerouslySetInnerHTML={{ __html: item }} />
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>
        );
      }
      case "smart": {
        const introMatches = s.content.match(/<p>[\s\S]*?<\/p>/);
        const intro = introMatches ? introMatches[0] : "";
        const items = getListItems(s.content);
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16 mx-auto max-w-4xl">
              <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2 rounded-xl border border-white/10 bg-white/5 p-4" dangerouslySetInnerHTML={{ __html: intro }} />
                {items.map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-white/10 bg-white/5 p-4" dangerouslySetInnerHTML={{ __html: item }} />
                ))}
              </div>
            </section>
          </Reveal>
        );
      }
      case "plan-track": {
        const items = getListItems(s.content);
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16 mx-auto max-w-4xl">
              <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {items.map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-white/10 bg-white/5 p-4" dangerouslySetInnerHTML={{ __html: item }} />
                ))}
              </div>
            </section>
          </Reveal>
        );
      }
      case "plan-30d": {
        const items = getListItems(s.content);
        const footer = s.content.replace(/[\s\S]*<ul>[\s\S]*<\/ul>/, "").trim();
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16">
              <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {items.map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-white/10 bg-white/5 p-4" dangerouslySetInnerHTML={{ __html: item }} />
                ))}
              </div>
              {footer ? <div className="mt-4 text-white/80" dangerouslySetInnerHTML={{ __html: footer }} /> : null}
            </section>
          </Reveal>
        );
      }
      case "summary":
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16 mx-auto max-w-3xl rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 p-6">
              <h2 className="text-2xl font-bold">{s.title}</h2>
              <div className="mt-3 text-white/90" dangerouslySetInnerHTML={{ __html: s.content }} />
            </section>
          </Reveal>
        );
      default:
        return (
          <Reveal key={s.id}>
            <section id={s.id} data-section-id={s.id} className="scroll-mt-16 mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-2xl font-bold">{s.title}</h2>
              <div className="mt-3 text-white/90" dangerouslySetInnerHTML={{ __html: s.content }} />
            </section>
          </Reveal>
        );
    }
  };

  return (
    <div>
      <div ref={containerRef}>
        {!sections ? (
          <div className="prose prose-invert max-w-none">{children}</div>
        ) : (
          <div className="space-y-6 md:space-y-8">
            {title ? (
              <Reveal>
                <header className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-600/20 via-fuchsia-600/10 to-indigo-600/20 p-6 md:p-8 backdrop-blur">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">{title}</h1>
                      <p className="mt-2 text-white/70">Poziom {moduleId}</p>
                    </div>
                    <div className="hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/70">
                      <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
                      <span>Aktywny</span>
                    </div>
                  </div>
                </header>
              </Reveal>
            ) : null}
            {(sections ?? []).map((s) => renderSection(s))}
            {/* End sentinel to detect full read */}
            <div id="end-of-content-sentinel" className="h-1 w-full" />
          </div>
        )}
      </div>

      {/* Sticky CTA */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center p-4">
        <div className="pointer-events-auto w-full max-w-3xl rounded-2xl border border-white/10 bg-black/50 backdrop-blur-md p-3 flex items-center justify-between gap-3">
          <div className="text-sm text-white/80">
            {scrolledToEnd ? 'Gotowe do quizu' : 'Przewiń do końca, aby przejść do quizu'}
          </div>
          <button
            disabled={!scrolledToEnd || saving}
            onClick={async () => {
              try {
                setSaving(true);
                await fetch(`/api/modules/${encodeURIComponent(moduleId)}/progress`, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ action: 'confirm' }),
                });
                const params = new URLSearchParams({ lang });
                window.location.href = `/konto/modules/${encodeURIComponent(moduleId)}/quiz?${params.toString()}`;
              } finally {
                setSaving(false);
              }
            }}
            className="rounded-xl bg-gradient-to-br from-fuchsia-600 to-violet-600 px-4 py-2 text-sm font-semibold disabled:opacity-50"
          >
            Zapoznałem się i chcę przejść do quizu
          </button>
        </div>
      </div>
    </div>
  );
}


