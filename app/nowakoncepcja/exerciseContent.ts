export const PHASE_DURATION_MS = 1400;
export const WORKOUT_BADGE = '3 serie po 10 powtórzeń';

export const WORKOUT_INTRO = {
  periodLabel: 'Okres 4 tygodnie',
  title: 'Wprowadzenie do bloku',
  purpose:
    'Ten blok wzmacnia organizm od podstaw: podnosi wydolność, buduje stabilność tułowia i przygotowuje stawy do pracy siłowej. Najpierw rozgrzewamy układ krążenia, potem aktywujemy mięśnie głębokie — dopiero później przechodzimy do ćwiczeń docelowych.',
  why: 'Nie gonimy tu rekordu. Budujemy bazę, dzięki której ciało pracuje pewniej, lżej i bez niepotrzebnego napięcia.',
};

export const ENDURANCE = {
  title: 'Wydolność',
  machine: 'Rower air bike',
  meta: 'do 10 min',
  why: 'Air bike rozgrzewa całe ciało naraz. Nogi i ramiona pracują razem, serce wchodzi w rytm, a stawy dostają ruch bez obciążenia.',
  how: 'Usiądź równo, chwyć rączki i zacznij spokojny rytm: pedałuj i prowadź ramiona do przodu i do tyłu. Oddychaj nosem, barki luźno.',
  rules: [
    'Tempo rozmowy — nie sprint',
    'Pięty prowadzą pedał, nie tylko palce',
    'Rączki pchasz i ciągniesz, tułów zostaje stabilny',
  ],
  imageSrc: '/nowakoncepcja/airbike.png?v=1',
  imageAlt: 'Julia — air bike, praca nóg i ramion',
};

export const ACTIVATION_COPY = {
  eyebrow: 'Przygotowanie',
  title: 'Muscle activation',
  text: 'To nie jest trening siłowy. To krótkie „włączenie” mięśni głębokich, żeby tułów trzymał linię, zanim wejdziemy w ćwiczenia docelowe.',
};

export type ActivationMove = {
  id: string;
  title: string;
  why: string;
  how: string;
  rules: string[];
  imageSrc: string;
  imageAlt: string;
};

export const MUSCLE_ACTIVATION: ActivationMove[] = [
  {
    id: 'bird-dog',
    title: 'Bird dog',
    why: 'Uczy tułów zostawać w miejscu, gdy ramię i noga idą w przeciwne strony.',
    how: 'Na czworakach wyciągnij przeciwległe ramię i nogę. Zatrzymaj 1–2 s, wróć kontrolowanie i zmień stronę.',
    rules: ['Biodra równo, bez skrętu', 'Brzuch napięty, plecy długie', 'Nie wynoś nogi wyżej niż biodro'],
    imageSrc: '/nowakoncepcja/activation-bird-dog.png?v=1',
    imageAlt: 'Julia — bird dog',
  },
  {
    id: 'dead-bug',
    title: 'Dead bug',
    why: 'Włącza głęboki brzuch i chroni lędźwie przy ruchu rąk i nóg.',
    how: 'Leż na plecach, lędźwie dociśnij do maty. Przeciwległe ramię i noga oddalają się od siebie, potem wracają.',
    rules: ['Kręgosłup nie odkleja się od maty', 'Ruch wolny, wydech przy wydłużeniu', 'Szyja luźna'],
    imageSrc: '/nowakoncepcja/activation-dead-bug.png?v=1',
    imageAlt: 'Julia — dead bug',
  },
  {
    id: 'side-plank',
    title: 'Side plank',
    why: 'Buduje boki tułowia i stabilność bioder — fundament pod przysiady i wyciskanie.',
    how: 'Na przedramieniu unieś biodra, ciało od głowy do stóp w jednej linii. Oddychaj, zmień stronę.',
    rules: ['Biodra nie opadają', 'Bark nad łokciem', 'Szyja w linii kręgosłupa'],
    imageSrc: '/nowakoncepcja/activation-side-plank.png?v=1',
    imageAlt: 'Julia — side plank',
  },
  {
    id: 'bench-pushups',
    title: 'Pompki na poręczach',
    why: 'Budzi klatkę, barki i core w wariancie łatwiejszym niż pompka na podłodze.',
    how: 'Dłonie na poręczach, ciało w desce. Zejdź klatką między uchwyty i wypchnij się, nie łamiąc linii bioder.',
    rules: ['Łokcie blisko tułowia', 'Nie zapadaj się w barkach', 'Głowa nie opada w dół'],
    imageSrc: '/nowakoncepcja/activation-bench-pushups.png?v=1',
    imageAlt: 'Julia — pompki na poręczach kalistenicznych',
  },
];

export type UpcomingTab = {
  id: string;
  label: string;
  meta: string;
};

export const UPCOMING_TABS: UpcomingTab[] = [
  { id: 'glute-bridge', label: 'Glute bridge with medicine ball', meta: '3×12' },
  { id: 'trx-squats', label: 'TRX squats', meta: '3×10' },
  { id: 'lat-bench', label: 'Lat Bench', meta: '3×8' },
  { id: 'flyes', label: 'Flyes', meta: '3×12' },
  { id: 'bi-tri', label: 'Biceps and triceps antagonism', meta: '2×8' },
  { id: 'pallof', label: 'Pallof press', meta: '2×10 / strona' },
  { id: 'diaphragm', label: 'Rolling the diaphragm', meta: '—' },
];

export const EXERCISE_TITLE = 'TRX squats';

export type WorkoutPlanItem =
  | { id: string; kind: 'section'; label: string }
  | { id: string; kind: 'subsection'; label: string }
  | { id: string; kind: 'item'; label: string; meta?: string; active?: boolean };

export const WORKOUT_PLAN: WorkoutPlanItem[] = [
  { id: 'sec-warmup', kind: 'section', label: 'Rozgrzewka' },
  { id: 'endurance', kind: 'item', label: ENDURANCE.machine, meta: ENDURANCE.meta },
  { id: 'sec-activation', kind: 'section', label: ACTIVATION_COPY.title },
  ...MUSCLE_ACTIVATION.map((move) => ({
    id: move.id,
    kind: 'item' as const,
    label: move.title,
  })),
  { id: 'sec-target', kind: 'section', label: 'Ćwiczenia docelowe' },
  ...UPCOMING_TABS.map((tab) => ({
    id: tab.id,
    kind: 'item' as const,
    label: tab.label,
    meta: tab.meta,
    active: tab.id === 'trx-squats',
  })),
];

/** Zostawione pod osobne zakładki ćwiczeń docelowych. */
export type PhaseId = 'start' | 'down' | 'up';

export type ExercisePhase = {
  id: PhaseId;
  title: string;
  cues: string[];
  imageSrc: string;
  imageAlt: string;
};

export const TRX_SQUAT_PHASES: ExercisePhase[] = [
  {
    id: 'start',
    title: 'Pozycja startowa',
    cues: ['Stań stabilnie', 'Chwyć taśmy TRX', 'Napnij brzuch'],
    imageSrc: '/nowakoncepcja/trx-start.png?v=julia',
    imageAlt: 'Julia — pozycja startowa, TRX przysiady',
  },
  {
    id: 'down',
    title: 'Ruch w dół',
    cues: ['Zejdź do przysiadu', 'Kolana prowadź stabilnie', 'Plecy proste'],
    imageSrc: '/nowakoncepcja/trx-down.png?v=form2',
    imageAlt: 'Julia — zejście do przysiadu, TRX przysiady',
  },
  {
    id: 'up',
    title: 'Powrót do góry',
    cues: ['Wypchnij przez pięty', 'Napnij pośladki', 'Wróć pionowo do góry'],
    imageSrc: '/nowakoncepcja/trx-up.png?v=heels',
    imageAlt: 'Julia — powrót do góry, TRX przysiady',
  },
];
