import fs from 'fs';
import path from 'path';

const root = path.join(process.cwd(), 'public', 'materiały');
const modules = Array.from({ length: 10 }, (_, i) => `module${i + 1}`);
const langs = ['EN', 'PL', 'RU'];

const moduleThemes = {
  module1: { EN: 'healthy lifestyle', PL: 'zdrowy styl życia', RU: 'здоровый образ жизни' },
  module2: { EN: 'musculoskeletal system & biomechanics', PL: 'układ mięśniowo‑szkieletowy i biomechanika', RU: 'опорно‑двигательный аппарат и биомеханика' },
  module3: { EN: 'strength training', PL: 'trening siłowy', RU: 'силовые тренировки' },
  module4: { EN: 'functional training & mobility', PL: 'trening funkcjonalny i mobilność', RU: 'функциональные тренировки и мобильность' },
  module5: { EN: 'cardio & metabolic training', PL: 'trening cardio i metaboliczny', RU: 'кардио‑ и метаболические тренировки' },
  module6: { EN: 'basics of nutrition', PL: 'podstawy dietetyki', RU: 'основы диетологии' },
  module7: { EN: 'meal planning & label reading', PL: 'planowanie posiłków i czytanie etykiet', RU: 'планирование питания и чтение этикеток' },
  module8: { EN: 'recovery & sleep', PL: 'regeneracja i sen', RU: 'восстановление и сон' },
  module9: { EN: 'assessment & diagnostics', PL: 'ocena i diagnostyka', RU: 'оценка и диагностика' },
  module10: { EN: 'summary & personal plan', PL: 'podsumowanie i plan osobisty', RU: 'сводка и личный план' },
};

const aspects = {
  EN: [
    'frequency', 'intensity', 'volume', 'technique', 'safety', 'progression', 'mobility', 'stability', 'range of motion',
    'rest intervals', 'tracking', 'measurement', 'goals', 'warm‑up', 'cool‑down', 'hydration', 'sleep', 'recovery',
    'consistency', 'adherence', 'planning', 'variation', 'autoregulation', 'injury prevention', 'periodisation',
    'check‑ups', 'self‑assessment', 'nutrition basics', 'label reading', 'energy balance', 'protein intake', 'carb timing',
    'fat quality', 'micronutrients', 'flexibility', 'balance', 'coordination', 'breathing', 'bracing', 'core control'
  ],
  PL: [
    'częstotliwość', 'intensywność', 'objętość', 'technika', 'bezpieczeństwo', 'progresja', 'mobilność', 'stabilność', 'zakres ruchu',
    'przerwy', 'śledzenie', 'pomiar', 'cele', 'rozgrzewka', 'schładzanie', 'nawodnienie', 'sen', 'regeneracja',
    'konsekwencja', 'wytrwałość', 'planowanie', 'wariacje', 'autoregulacja', 'profilaktyka urazów', 'periodyzacja',
    'badania kontrolne', 'samoocena', 'podstawy dietetyki', 'czytanie etykiet', 'bilans energetyczny', 'spożycie białka', 'timing węglowodanów',
    'jakość tłuszczów', 'mikroskładniki', 'elastyczność', 'równowaga', 'koordynacja', 'oddychanie', 'napinanie', 'kontrola core'
  ],
  RU: [
    'частота', 'интенсивность', 'объём', 'техника', 'безопасность', 'прогрессия', 'мобильность', 'стабильность', 'амплитуда',
    'интервалы отдыха', 'отслеживание', 'измерение', 'цели', 'разминка', 'заминка', 'гидратация', 'сон', 'восстановление',
    'последовательность', 'приверженность', 'планирование', 'вариативность', 'авторегуляция', 'профилактика травм', 'периодизация',
    'медосмотры', 'самооценка', 'основы диетологии', 'чтение этикеток', 'энергетический баланс', 'потребление белка', 'тайминг углеводов',
    'качество жиров', 'микронутриенты', 'гибкость', 'равновесие', 'координация', 'дыхание', 'напряжение корпуса', 'контроль кора'
  ]
};

function genQuestion(mod, lang, seed) {
  const theme = moduleThemes[mod]?.[lang] || 'topic';
  const v = (n) => (seed % n) + 1;
  if (lang === 'EN') {
    const asp = aspects.EN[seed % aspects.EN.length];
    const q = `In ${theme}, which is correct about ${asp}?`;
    const opts = [
      `It should be ignored entirely`,
      `Use evidence‑based, progressive approach to ${asp}`,
      `Rely on random changes to ${asp}`,
      `Never measure ${asp}`,
    ];
    return { question: q, options: opts, correctAnswer: 1 };
  }
  if (lang === 'PL') {
    const asp = aspects.PL[seed % aspects.PL.length];
    const q = `W obszarze „${theme}” co jest prawidłowe o „${asp}”?`;
    const opts = [
      `Należy całkowicie ignorować „${asp}”`,
      `Stosuj podejście oparte na dowodach i stopniową progresję „${asp}”`,
      `Opieraj „${asp}” na losowych zmianach`,
      `Nigdy nie mierz „${asp}”`,
    ];
    return { question: q, options: opts, correctAnswer: 1 };
  }
  // RU
  const asp = aspects.RU[seed % aspects.RU.length];
  const q = `В области «${theme}» что верно о «${asp}»?`;
  const opts = [
    `«${asp}» следует полностью игнорировать`,
    `Используйте научный, постепенный подход к «${asp}»`,
    `Стройте «${asp}» на случайных изменениях`,
    `Никогда не измеряйте «${asp}»`,
  ];
  return { question: q, options: opts, correctAnswer: 1 };
}

function uniquefy(quiz, mod, lang) {
  const seen = new Set();
  const out = [];
  // keep first occurrences only
  for (const item of quiz) {
    const q = String(item?.question || '').trim();
    if (!q) continue;
    if (seen.has(q)) continue;
    if (!Array.isArray(item.options) || item.options.length !== 4) continue;
    if (typeof item.correctAnswer !== 'number') continue;
    out.push(item);
    seen.add(q);
  }
  let seed = 0;
  while (out.length < 30) {
    const candidate = genQuestion(mod, lang, seed++);
    if (!seen.has(candidate.question)) {
      out.push(candidate);
      seen.add(candidate.question);
    }
    if (seed > 1000) break; // safety guard
  }
  return out;
}

function loadQuiz(pathname) {
  const raw = fs.readFileSync(pathname, 'utf8');
  let arr;
  try {
    arr = JSON.parse(raw);
  } catch {
    arr = [];
  }
  return Array.isArray(arr) ? arr : [];
}

let changed = [];
for (const mod of modules) {
  for (const lang of langs) {
    const qPath = path.join(root, mod, `quiz_${mod}_${lang}.json`);
    if (!fs.existsSync(qPath)) continue;
    const current = loadQuiz(qPath);
    const unique = uniquefy(current, mod, lang);
    if (unique.length !== current.length || unique.length < 30) {
      fs.writeFileSync(qPath, JSON.stringify(unique, null, 2), 'utf8');
      changed.push({ module: mod, lang, before: current.length, after: unique.length });
    }
  }
}

console.log(JSON.stringify({ changed }, null, 2));


