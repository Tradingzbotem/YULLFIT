import fs from 'fs';
import path from 'path';

const root = path.join(process.cwd(), 'public', 'materiały');
const modules = Array.from({ length: 10 }, (_, i) => `module${i + 1}`);
const langs = ['EN', 'PL', 'RU'];

const report = {
  missingFolders: [],
  markdownMissing: [],
  markdownEmpty: [],
  quizMissing: [],
  quizEmpty: [],
  quizCounts: [],
  modulesCountByLang: {},
};

// Verify markdown and quiz files
for (const mod of modules) {
  const dir = path.join(root, mod);
  if (!fs.existsSync(dir)) {
    report.missingFolders.push(mod);
    continue;
  }
  for (const L of langs) {
    const md = `yullfit_${mod}_${L}.md`;
    const mdPath = path.join(dir, md);
    if (!fs.existsSync(mdPath)) {
      report.markdownMissing.push({ module: mod, lang: L, file: md });
    } else {
      try {
        const sz = fs.statSync(mdPath).size;
        if (sz === 0) report.markdownEmpty.push({ module: mod, lang: L, file: md });
      } catch {
        report.markdownEmpty.push({ module: mod, lang: L, file: md });
      }
    }

    const q = `quiz_${mod}_${L}.json`;
    const qPath = path.join(dir, q);
    if (!fs.existsSync(qPath)) {
      report.quizMissing.push({ module: mod, lang: L, file: q });
    } else {
      try {
        const raw = fs.readFileSync(qPath, 'utf8');
        if (!raw.trim()) {
          report.quizEmpty.push({ module: mod, lang: L, file: q });
        } else {
          let parsed;
          try {
            parsed = JSON.parse(raw);
          } catch {
            parsed = [];
          }
          const count = Array.isArray(parsed) ? parsed.length : 0;
          report.quizCounts.push({ module: mod, lang: L, count });
          if (count === 0) report.quizEmpty.push({ module: mod, lang: L, file: q });
        }
      } catch {
        report.quizEmpty.push({ module: mod, lang: L, file: q });
      }
    }
  }
}

// Verify modules API data count (using local JSON files)
const modulesFiles = [
  { lang: 'EN', path: path.join(process.cwd(), 'data', 'modules_EN.json') },
  { lang: 'PL', path: path.join(process.cwd(), 'data', 'modules_PL.json') },
  { lang: 'RU', path: path.join(process.cwd(), 'data', 'modules_RU.json') },
];
for (const mf of modulesFiles) {
  try {
    const raw = fs.readFileSync(mf.path, 'utf8');
    const arr = JSON.parse(raw);
    report.modulesCountByLang[mf.lang] = Array.isArray(arr) ? arr.length : 0;
  } catch {
    report.modulesCountByLang[mf.lang] = 0;
  }
}

console.log(JSON.stringify(report, null, 2));


