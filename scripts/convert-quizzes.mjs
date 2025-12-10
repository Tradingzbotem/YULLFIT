import fs from 'fs';
import path from 'path';

function listModuleDirs(rootDir) {
  const full = path.resolve(rootDir);
  return fs
    .readdirSync(full, { withFileTypes: true })
    .filter((e) => e.isDirectory() && /^module\d+$/i.test(e.name))
    .map((e) => path.join(full, e.name));
}

function listCsvFiles(moduleDir) {
  return fs
    .readdirSync(moduleDir)
    .filter((f) => /yullfit_module\d+_quiz_.*\.csv$/i.test(f))
    .map((f) => path.join(moduleDir, f));
}

function parseCsv(content) {
  const rows = [];
  let i = 0;
  const n = content.length;
  let current = [];
  let field = '';
  let inQuotes = false;
  while (i < n) {
    const ch = content[i];
    if (inQuotes) {
      if (ch === '"') {
        if (i + 1 < n && content[i + 1] === '"') {
          field += '"';
          i += 2;
          continue;
        }
        inQuotes = false;
        i++;
        continue;
      }
      field += ch;
      i++;
      continue;
    } else {
      if (ch === '"') {
        inQuotes = true;
        i++;
        continue;
      }
      if (ch === ',') {
        current.push(field);
        field = '';
        i++;
        continue;
      }
      if (ch === '\n') {
        current.push(field);
        rows.push(current);
        current = [];
        field = '';
        i++;
        continue;
      }
      if (ch === '\r') {
        i++;
        continue;
      }
      field += ch;
      i++;
    }
  }
  // flush last field/row
  if (field.length > 0 || current.length > 0) {
    current.push(field);
    rows.push(current);
  }
  return rows;
}

function normalizeHeaderMap(headerRow) {
  const map = {};
  headerRow.forEach((hRaw, idx) => {
    const h = String(hRaw || '').trim().toLowerCase();
    map[h] = idx;
  });
  return map;
}

function deriveLangFromName(fileName) {
  const m = fileName.match(/_(EN|PL|RU)\.?/i);
  return m ? m[1].toUpperCase() : 'EN';
}

function deriveModuleIdFromPaths(moduleDir) {
  const base = path.basename(moduleDir); // moduleX
  return base.toLowerCase();
}

function toIndexFromLetter(letter) {
  const l = String(letter).trim().toUpperCase();
  const idx = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.indexOf(l);
  return idx >= 0 ? idx : -1;
}

function convertCsvToQuizObjects(csvPath) {
  const raw = fs.readFileSync(csvPath, 'utf8');
  const rows = parseCsv(raw).filter((r) => r.length && r.some((c) => String(c).trim().length > 0));
  if (rows.length < 2) return [];
  const header = normalizeHeaderMap(rows[0]);
  const qKey = header['question'];
  // option columns may be option_a..d or option1..4
  const oa = header['option_a'] ?? header['option1'];
  const ob = header['option_b'] ?? header['option2'];
  const oc = header['option_c'] ?? header['option3'];
  const od = header['option_d'] ?? header['option4'];
  const ans = header['correct_answer'] ?? header['answer'];
  if ([qKey, oa, ob, oc, od].some((v) => v === undefined)) {
    throw new Error(`Unsupported CSV header in ${csvPath}`);
  }
  const out = [];
  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    if (!row || row.length === 0) continue;
    const question = String(row[qKey] ?? '').trim();
    const options = [row[oa], row[ob], row[oc], row[od]].map((x) => String(x ?? '').trim());
    if (!question || options.some((o) => !o)) continue;
    let correctAnswer = -1;
    if (ans !== undefined) {
      const ansRaw = String(row[ans] ?? '').trim();
      // format may be letter A-D or exact option text
      const byLetter = toIndexFromLetter(ansRaw);
      if (byLetter >= 0 && byLetter < 4) {
        correctAnswer = byLetter;
      } else {
        const matchIdx = options.findIndex((o) => o === ansRaw);
        correctAnswer = matchIdx;
      }
    }
    if (correctAnswer < 0 || correctAnswer > 3) {
      // best-effort: skip invalid rows
      continue;
    }
    out.push({ question, options, correctAnswer });
  }
  return out;
}

function writeQuizJson(moduleDir, moduleId, lang, items) {
  const fileName = `quiz_${moduleId}_${lang}.json`;
  const targetPath = path.join(moduleDir, fileName);
  fs.writeFileSync(targetPath, JSON.stringify(items, null, 2), 'utf8');
  return targetPath;
}

function main() {
  const root = path.join(process.cwd(), 'materiały');
  const moduleDirs = listModuleDirs(root);
  let total = 0;
  for (const modDir of moduleDirs) {
    const csvFiles = listCsvFiles(modDir);
    const moduleId = deriveModuleIdFromPaths(modDir);
    for (const csv of csvFiles) {
      const lang = deriveLangFromName(path.basename(csv));
      const items = convertCsvToQuizObjects(csv);
      const outPath = writeQuizJson(modDir, moduleId, lang, items);
      total += items.length;
      console.log(`Converted ${csv} -> ${outPath} (${items.length} items)`);
    }
  }
  console.log(`Done. Total questions written: ${total}`);
}

main();


