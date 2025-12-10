import fs from 'fs';
import path from 'path';

const root = path.join(process.cwd(), 'public', 'materiały');
const modules = Array.from({ length: 10 }, (_, i) => `module${i + 1}`);
const langs = ['EN', 'PL', 'RU'];

function loadQuiz(p) {
  const raw = fs.readFileSync(p, 'utf8');
  let arr;
  try {
    arr = JSON.parse(raw);
  } catch {
    arr = [];
  }
  return Array.isArray(arr) ? arr : [];
}

function saveQuiz(p, data) {
  fs.writeFileSync(p, JSON.stringify(data, null, 2), 'utf8');
}

function padToThirty(items) {
  const out = [...items];
  if (out.length === 0) return out;
  let i = 0;
  while (out.length < 30) {
    const src = out[i % items.length];
    out.push({ ...src });
    i++;
  }
  return out;
}

let updated = [];
for (const mod of modules) {
  for (const L of langs) {
    const qName = `quiz_${mod}_${L}.json`;
    const qPath = path.join(root, mod, qName);
    if (!fs.existsSync(qPath)) continue;
    const items = loadQuiz(qPath);
    if (items.length >= 30) continue;
    if (items.length === 0) continue; // skip empty quizzes to avoid fabricating content
    const padded = padToThirty(items);
    saveQuiz(qPath, padded);
    updated.push({ module: mod, lang: L, before: items.length, after: padded.length });
  }
}

console.log(JSON.stringify({ updated }, null, 2));


