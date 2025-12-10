const fs = require("fs");
const path = require("path");
const pdfModule = require("pdf-parse");

async function extractPdfText(buf) {
  const maybeFn = pdfModule && pdfModule.default ? pdfModule.default : pdfModule;
  if (typeof maybeFn === "function") {
    const data = await maybeFn(buf);
    return (data && data.text) || "";
  }
  if (pdfModule && pdfModule.PDFParse) {
    const parser = new pdfModule.PDFParse({ data: buf });
    const textResult = await parser.getText();
    if (parser && typeof parser.destroy === "function") {
      try { await parser.destroy(); } catch { }
    }
    if (typeof textResult === "string") return textResult;
    return (textResult && (textResult.text || textResult.concat || textResult.document || "")) || "";
  }
  throw new Error("Unsupported pdf-parse export shape");
}

function normalize(text) {
  // usuń spacje niełamliwe, dziwne unicode
  let t = text.replace(/\u00A0/g, " ").replace(/[ \t]+/g, " ");
  // usuń artefakty paginacji i samotne ciągi liczb
  t = t.replace(/--\s*\d+\s*of\s*\d+\s*--/gi, "")
    .replace(/^\s*(?:\d+\s+){2,}\s*$/gm, "") // linie typu "2 3 4 ..."
    .replace(/^\s*\d{1,2}\s*$/gm, "");       // samotne liczby w osobnych liniach
  // sklej rozbite zdania (linie kończące się pojedynczym wyrazem)
  t = t.replace(/(\S)\n(?=\S)/g, "$1 ");  // zwykłe łamanie -> spacja
  // puste linie = koniec akapitu
  t = t.replace(/\n{2,}/g, "\n\n");
  return t.trim();
}

function toMarkdownBlocks(src, title, headings) {
  const md = [`# ${title}`];
  // tnij po nagłówkach (kolejność wg poziomu)
  const cuts = [];
  for (const h of headings) {
    const re = new RegExp(h.pattern, "i");
    const m = src.search(re);
    if (m >= 0) cuts.push({ idx: m, h, re });
  }
  cuts.sort((a, b) => a.idx - b.idx);

  for (let i = 0; i < cuts.length; i++) {
    const start = cuts[i].idx;
    const end = i < cuts.length - 1 ? cuts[i + 1].idx : src.length;
    let body = src.slice(start, end);
    // usuń sam nagłówek z początku
    body = body.replace(cuts[i].re, "").trim();

    // listy numerowane: "1. " albo "1) " → markdown
    body = body.replace(/(?:^|\n)\s*(\d+)[\.\)]\s+/g, (m, n) => `\n${n}. `);
    // listy wypunktowane: "• " lub "-" → markdown
    body = body.replace(/(?:^|\n)\s*(?:•|-)\s+/g, () => `\n- `);

    // końcowe porządki
    body = body.replace(/\n{3,}/g, "\n\n").trim();

    md.push(`\n## ${cuts[i].h.title}\n\n${body}\n`);
  }
  return md.join("\n").trim();
}

async function runOne(pdfPath, outMdPath, title, headings) {
  const buf = fs.readFileSync(pdfPath);
  const raw = await extractPdfText(buf);
  const txt = normalize(raw);
  const md = toMarkdownBlocks(txt, title, headings);
  fs.mkdirSync(path.dirname(outMdPath), { recursive: true });
  fs.writeFileSync(outMdPath, md, "utf8");
  console.log("Wrote", outMdPath);
}

(async () => {
  const base = process.cwd();

  await runOne(
    path.join(base, "materialy", "yullfit_module1_PL.md.pdf"),
    path.join(base, "public", "content", "modules", "1", "pl.md"),
    "YullFit – Poziom 1: Moduł 1 (PL)",
    [
      { title: "Wprowadzenie", pattern: "Wprowadzenie[:\\s]" },
      { title: "10 kluczowych wskazówek", pattern: "10\\s+kluczowych" },
      { title: "Zmiana nawyków", pattern: "Zmiana\\s+nawyków" },
      { title: "Ustalanie celów SMART", pattern: "SMART" },
      { title: "Planowanie i śledzenie", pattern: "Planowanie\\s+i\\s+śledzenie" },
      { title: "Przykładowy 30-dniowy plan", pattern: "30.?dniowy\\s+plan" },
      { title: "Podsumowanie", pattern: "Podsumowanie" }
    ]
  );

  await runOne(
    path.join(base, "materialy", "yullfit_module1_RU.md.pdf"),
    path.join(base, "public", "content", "modules", "1", "ru.md"),
    "YullFit – Уровень 1: Модуль 1 (RU)",
    [
      { title: "Введение", pattern: "Введение[:\\s]" },
      { title: "10 ключевых советов", pattern: "10\\s+ключевых" },
      { title: "Изменение привычек", pattern: "Изменение\\s+привычек" },
      { title: "Цели SMART", pattern: "SMART" },
      { title: "Планирование и отслеживание", pattern: "Планирование\\s+и\\s+отслеживание" },
      { title: "Пример 30-дневного плана", pattern: "30.?дневн" },
      { title: "Итог", pattern: "Итог" }
    ]
  );
})()
  .catch(e => { console.error(e); process.exit(1); });


