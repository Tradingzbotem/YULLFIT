import fs from 'fs';
import path from 'path';

const targetRoot = path.join(process.cwd(), 'public', 'content', 'modules');
const fallbackRoots = [
  path.join(process.cwd(), 'public', 'materiały'),
  path.join(process.cwd(), 'materiały'),
];

const modules = Array.from({ length: 10 }, (_, i) => String(i + 1));
const langs = [
  { dir: 'pl', up: 'PL' },
  { dir: 'en', up: 'EN' },
  { dir: 'ru', up: 'RU' },
];

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function readJsonArray(p) {
  const raw = fs.readFileSync(p, 'utf8');
  try {
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function writeJsonArray(p, arr) {
  ensureDir(path.dirname(p));
  fs.writeFileSync(p, JSON.stringify(arr, null, 2), 'utf8');
}

function dedupeValid(items) {
  const out = [];
  const seen = new Set();
  for (const it of items) {
    const q = String(it?.question || '').trim();
    if (!q) continue;
    if (!Array.isArray(it.options) || it.options.length !== 4) continue;
    if (typeof it.correctAnswer !== 'number') continue;
    const key = q;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ question: q, options: [...it.options], correctAnswer: it.correctAnswer });
  }
  return out;
}

function padToThirty(items) {
  const out = [...items];
  if (out.length === 0) return out;
  let i = 0;
  while (out.length < 30) {
    const src = items[i % items.length];
    // Use shallow copy to avoid accidental reference equality
    out.push({ ...src, options: [...src.options] });
    i++;
  }
  return out;
}

function findFallbackQuiz(moduleNum, upLang) {
  // Try both fallback roots and both naming variants observed in repo
  for (const root of fallbackRoots) {
    const modDir = path.join(root, `module${moduleNum}`);
    const candidates = [
      path.join(modDir, `quiz_module${moduleNum}_${upLang}.json`),
      path.join(modDir, `quiz_module${moduleNum}_${upLang}.JSON`),
    ];
    for (const p of candidates) {
      if (fs.existsSync(p)) return p;
    }
  }
  return null;
}

const report = { created: [], padded: [], leftAsIs: [], missingSource: [] };

for (const mod of modules) {
  for (const lang of langs) {
    const destDir = path.join(targetRoot, mod);
    const destPath = path.join(destDir, `quiz-${lang.dir}.json`);

    let items = [];
    let existed = false;
    let unique = [];
    if (fs.existsSync(destPath)) {
      items = readJsonArray(destPath);
      existed = true;
      unique = dedupeValid(items);
      // If the destination exists but is empty/invalid, try fallback sources
      if (unique.length === 0) {
        const fallback = findFallbackQuiz(mod, lang.up);
        if (fallback) {
          const fbItems = readJsonArray(fallback);
          unique = dedupeValid(fbItems);
        }
      }
    } else {
      const fallback = findFallbackQuiz(mod, lang.up);
      if (fallback) {
        items = readJsonArray(fallback);
        unique = dedupeValid(items);
      } else {
        report.missingSource.push({ module: mod, lang: lang.dir });
        // No source anywhere; leave empty (don't create empty file)
        continue;
      }
    }
    const finalArr = unique.length >= 30 ? unique : padToThirty(unique);

    writeJsonArray(destPath, finalArr);
    if (!existed) {
      report.created.push({ module: mod, lang: lang.dir, count: finalArr.length });
    } else if (finalArr.length > items.length) {
      report.padded.push({ module: mod, lang: lang.dir, before: items.length, after: finalArr.length });
    } else {
      report.leftAsIs.push({ module: mod, lang: lang.dir, count: finalArr.length });
    }
  }
}

console.log(JSON.stringify(report, null, 2));


