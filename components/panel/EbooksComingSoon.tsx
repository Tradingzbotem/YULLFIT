import { BookOpen } from 'lucide-react';
import type { LandingCopy } from '@/lib/landing-copy';

type Copy = LandingCopy['panel']['ebooksComingSoon'];

export default function EbooksComingSoon({ copy }: { copy: Copy }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-start gap-3">
        <span className="inline-flex items-center rounded-full border border-[rgba(44,39,36,0.12)] bg-[rgba(253,246,243,0.94)] px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[#6a5c58]">
          {copy.badge}
        </span>
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[rgba(44,39,36,0.1)] bg-[rgba(234,211,207,0.45)] text-[#5a4a46]">
            <BookOpen className="h-5 w-5" strokeWidth={1.7} aria-hidden />
          </span>
          <div>
            <h3 className="text-[1.12rem] font-semibold tracking-tight text-[#2a2422]">{copy.title}</h3>
            <p className="mt-2 max-w-[38rem] text-[0.9375rem] leading-relaxed text-[#4a4e4a]">{copy.body}</p>
          </div>
        </div>
      </div>

      <div>
        <p className="landing-form-label text-[0.6875rem] font-semibold uppercase tracking-[0.1em]">{copy.topicsTitle}</p>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {copy.topics.map((topic) => (
            <li key={topic.title} className="rounded-[18px] border border-[rgba(44,39,36,0.1)] bg-[rgba(253,246,243,0.72)] px-4 py-4">
              <p className="text-[0.95rem] font-semibold text-[#2a2422]">{topic.title}</p>
              <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-[#5a524e]">{topic.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
