"use client";

import { useEffect, useMemo, useRef, useState } from 'react';

export type ModuleSectionData = { id: string; title: string; content: string };

export function ModuleContent({
  sections,
  onActiveChange,
  onDone,
}: {
  sections: ModuleSectionData[];
  onActiveChange: (id: string | null) => void;
  onDone: (id: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const ids = useMemo(() => sections.map((s) => s.id), [sections]);
  const [observer, setObserver] = useState<IntersectionObserver | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (a.boundingClientRect.top < b.boundingClientRect.top ? -1 : 1));
        if (visible[0]) {
          const id = visible[0].target.getAttribute('data-section-id');
          onActiveChange(id);
        }
        for (const e of entries) {
          if (e.isIntersecting) {
            const id = e.target.getAttribute('data-section-id');
            if (id) onDone(id);
          }
        }
      },
      { root: null, rootMargin: '0px 0px -60% 0px', threshold: [0.25, 0.66, 1] }
    );
    setObserver(obs);
    const nodes = Array.from(containerRef.current.querySelectorAll('[data-section-id]'));
    nodes.forEach((n) => obs.observe(n));
    return () => obs.disconnect();
  }, [sections, onActiveChange, onDone]);

  const jumpTo = (id: string) => {
    const el = containerRef.current?.querySelector(`[data-section-id="${id}"]`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={containerRef} className="space-y-10">
      {sections.map((s) => (
        <section key={s.id} data-section-id={s.id} className="scroll-mt-24">
          <h2 className="text-lg font-semibold mb-2">{s.title}</h2>
          <div className="prose prose-invert prose-neutral max-w-none" dangerouslySetInnerHTML={{ __html: s.content }} />
        </section>
      ))}
    </div>
  );
}


