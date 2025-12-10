export type QuizItem = { question: string; options: string[]; correctAnswer?: number };

function normalizeText(s: string) {
  if (!s) return '';
  // trim, lowercase, normalize diacritics, collapse whitespace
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

export function dedupeQuestions<T extends QuizItem>(items: T[]) {
  const map = new Map<string, T>();
  for (const it of items) {
    const key = normalizeText(it.question || '');
    if (!map.has(key)) map.set(key, it);
  }
  return Array.from(map.values());
}

export function shuffle<T>(arr: T[]) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}

export function extractQuestionTexts(items: QuizItem[]) {
  return items.map((q) => (q.question || '').trim()).filter(Boolean);
}
