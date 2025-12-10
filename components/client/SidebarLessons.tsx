"use client";

import { useMemo } from 'react';

export type ModuleSection = { id: string; title: string };

export function SidebarLessons({
  sections,
  activeSectionId,
  doneSectionIds,
  onJump,
}: {
  sections: ModuleSection[];
  activeSectionId: string | null;
  doneSectionIds: Set<string>;
  onJump: (sectionId: string) => void;
}) {
  const items = useMemo(() => sections, [sections]);

  return (
    <aside className="sticky top-4 h-[calc(100vh-2rem)] overflow-y-auto pr-4 border-r border-neutral-800">
      <ul className="space-y-1">
        {items.map((s) => {
          const active = s.id === activeSectionId;
          const done = doneSectionIds.has(s.id);
          return (
            <li key={s.id}>
              <button
                onClick={() => onJump(s.id)}
                className={`w-full text-left px-3 py-2 rounded transition-colors ${active
                    ? 'bg-yellow-300 text-black'
                    : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-200'
                  }`}
              >
                <span className="inline-flex items-center gap-2">
                  {done ? (
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-green-400" />
                  ) : (
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-neutral-600" />
                  )}
                  <span className="truncate">{s.title}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}


