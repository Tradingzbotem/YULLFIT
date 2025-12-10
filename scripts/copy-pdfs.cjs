const fs = require('fs');
const path = require('path');

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function copyIfExists(src, dest) {
  if (fs.existsSync(src)) {
    ensureDir(path.dirname(dest));
    fs.copyFileSync(src, dest);
    console.log('Copied', src, '->', dest);
    return true;
  }
  return false;
}

function main() {
  const cwd = process.cwd();
  const destDir = path.join(cwd, 'materialy');
  ensureDir(destDir);

  const files = [
    'yullfit_module1_PL.md.pdf',
    'yullfit_module1_RU.md.pdf',
  ];

  const candidates = [
    (fname) => path.join(cwd, 'materiały', 'module1', fname),
    (fname) => path.join(cwd, 'public', 'materiały', 'module1', fname),
  ];

  for (const f of files) {
    let copied = false;
    for (const mk of candidates) {
      const src = mk(f);
      if (copyIfExists(src, path.join(destDir, f))) { copied = true; break; }
    }
    if (!copied) {
      console.warn('[warn] Missing source for', f);
    }
  }
}

main();


