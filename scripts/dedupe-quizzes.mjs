import fs from 'fs/promises';
import path from 'path';
// Local copies of normalization/dedupe utilities (avoid importing TS file)
function normalizeText(s) {
  if (!s) return '';
  const t = s
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/[\u2000-\u206F\u2E00-\u2E7F'"“”„”«»`~!@#\$%\^&*()_+=\[\]{};:.,<>/?\\|-]/g, '')
    .trim();
  return t;
}

function dedupeQuestions(items) {
  const map = new Map();
  for (const it of items) {
    const key = normalizeText(it.question || '');
    if (!map.has(key)) map.set(key, it);
  }
  return Array.from(map.values());
}

function extractQuestionTexts(items) {
  return items.map((q) => (q.question || '').trim()).filter(Boolean);
}

async function readJson(file) {
  const raw = await fs.readFile(file, 'utf8');
  try {
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

async function collectFromContentModules(root) {
  const base = path.join(root, 'public', 'content', 'modules');
  const out = [];
  try {
    const moduleDirs = await fs.readdir(base);
    for (const md of moduleDirs) {
      const dir = path.join(base, md);
      const stat = await fs.stat(dir).catch(() => null);
      if (!stat || !stat.isDirectory()) continue;
      const files = await fs.readdir(dir).catch(() => []);
      for (const f of files) {
        if (!f.startsWith('quiz-') || !f.endsWith('.json')) continue;
        const file = path.join(dir, f);
        const data = await readJson(file);
        if (Array.isArray(data)) out.push(...data);
      }
    }
  } catch (e) {
    // ignore
  }
  return out;
}

async function collectFromMaterialy(root) {
  const base = path.join(root, 'public', 'materiały');
  const out = [];
  try {
    const moduleDirs = await fs.readdir(base);
    for (const md of moduleDirs) {
      const dir = path.join(base, md);
      const stat = await fs.stat(dir).catch(() => null);
      if (!stat || !stat.isDirectory()) continue;
      const files = await fs.readdir(dir).catch(() => []);
      for (const f of files) {
        if (!f.toLowerCase().startsWith('quiz_') || !f.toLowerCase().endsWith('.json')) continue;
        const file = path.join(dir, f);
        const data = await readJson(file);
        if (Array.isArray(data)) out.push(...data);
      }
    }
  } catch (e) {
    // ignore
  }
  return out;
}

async function main() {
  const root = process.cwd();
  const fromContent = await collectFromContentModules(root);
  const fromMat = await collectFromMaterialy(root);
  const all = [...fromContent, ...fromMat];
  console.log(`Found ${all.length} total question entries (raw)`);
  const deduped = dedupeQuestions(all);
  console.log(`After dedupe: ${deduped.length} unique questions`);
  const texts = extractQuestionTexts(deduped);
  const outPath = path.join(process.cwd(), 'scripts', 'unique-questions.txt');
  await fs.writeFile(outPath, texts.join('\n'), 'utf8');
  console.log(`Wrote unique questions to ${outPath}`);
  // Also print to stdout for quick copy
  console.log('--- Unique questions ---');
  for (const t of texts) console.log(t);
}

main().catch((e) => { console.error(e); process.exit(1); });
