// Server Component
import fs from "node:fs/promises";
import path from "node:path";
import ModuleContentClient from "@/components/learning/ModuleContentClient";
import MarkdownRender from "@/components/learning/MarkdownRender";
import { cookies } from "next/headers";

type PageProps = { params: Promise<{ moduleId: string }>; searchParams?: Promise<{ lang?: string }> };

async function readIfExists(filePath: string) {
  try { return await fs.readFile(filePath, "utf8"); } catch { return null; }
}

export default async function ModulePage({ params, searchParams }: PageProps) {
  const { moduleId } = await params;
  const cookieLang = (await cookies()).get('lang')?.value as ("pl" | "en" | "ru" | undefined);
  const qLang = ((await searchParams)?.lang?.toLowerCase() as ("pl" | "en" | "ru" | undefined));
  const lang = (qLang ?? cookieLang ?? "pl");

  const base = path.join(process.cwd(), "public", "content", "modules", moduleId);

  // 1) Spróbuj wczytać wersję ustrukturyzowaną (JSON)
  const jsonPath = path.join(base, `${lang}.json`);
  const rawJson = await readIfExists(jsonPath);
  const structured = rawJson ? (JSON.parse(rawJson) as { title?: string; sections?: { id: string; title: string; content: string }[] }) : null;

  // 2) Dodatkowo wczytaj Markdown (fallback / dodatkowy render pod treścią)
  const mdPath = path.join(base, `${lang}.md`);
  const md = await readIfExists(mdPath);

  // 3) Jeśli nie ma JSON, złącz JSON-ową strukturę z Markdownem (fallback do starego wyglądu)
  let htmlOrMd = "";
  if (!structured && !md) {
    const fallbackJson = await readIfExists(jsonPath);
    if (fallbackJson) {
      const data = JSON.parse(fallbackJson) as { title?: string; sections?: { id: string; title: string; content: string }[] };
      const parts: string[] = [];
      if (data.title) parts.push(`# ${data.title}`);
      for (const s of data.sections ?? []) {
        parts.push(`\n\n## ${s.title}\n\n${s.content}`);
      }
      htmlOrMd = parts.join("\n");
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <ModuleContentClient
        moduleId={moduleId}
        lang={lang}
        title={structured?.title}
        sections={structured?.sections}
      >
        {structured ? null : md ? (
          <MarkdownRender md={md} />
        ) : htmlOrMd ? (
          <MarkdownRender md={htmlOrMd} />
        ) : (
          <p className="opacity-80">Brak wersji tekstowej — treść w przygotowaniu.</p>
        )}
      </ModuleContentClient>
    </div>
  );
}
