export type MoodKey = 'vidam' | 'nyugodt' | 'stresszes' | 'fokuszalt' | 'fáradt';

export type Mood = {
  key: MoodKey;
  name: string;
  description: string;
  gradient: string; // tailwind classes for bg gradient (kept for fallback)
  accent: string;   // tailwind classes for accent color (legacy)
  suggestions: string[];
  colors: { bgFrom: string; bgVia: string; bgTo: string; accent: string; accent2: string; };
};

export const MOODS: Record<MoodKey, Mood> = {
  vidam: {
    key: 'vidam',
    name: 'Vidám',
    description: 'Energia és pozitív hangulat – vágj bele új dolgokba!',
    gradient: 'from-pink-300 via-rose-200 to-amber-200',
    accent: 'bg-pink-600',
    suggestions: [
      'Írj 3 új ötletet, amit szívesen kipróbálnál',
      'Hívj fel valakit, akinek örömet szereznél',
      'Haladj egy nagyobb célod felé 20 percet'
    ],
    colors: { bgFrom: '#fbcfe8', bgVia: '#fecdd3', bgTo: '#fde68a', accent: '#db2777', accent2: '#f43f5e' }
  },
  nyugodt: {
    key: 'nyugodt',
    name: 'Nyugodt',
    description: 'Békés, kiegyensúlyozott fókusz – apró lépések, tiszta fej.',
    gradient: 'from-sky-200 via-cyan-100 to-emerald-100',
    accent: 'bg-sky-600',
    suggestions: [
      'Rendezd a teendőidet fontosság szerint',
      'Csinálj egy 10 perces sétát',
      'Olvass 5 oldalt egy könyvből'
    ],
    colors: { bgFrom: '#bae6fd', bgVia: '#cffafe', bgTo: '#d1fae5', accent: '#0284c7', accent2: '#12a3d7' }
  },
  stresszes: {
    key: 'stresszes',
    name: 'Stresszes',
    description: 'Sok az inger – vágd le a zajt és tedd egyszerűbbé.',
    gradient: 'from-stone-200 via-zinc-100 to-slate-200',
    accent: 'bg-amber-600',
    suggestions: [
      'Írj ki magadból mindent – brain dump 5 perc',
      'Válassz 1 (!) kicsi feladatot és csak azt csináld',
      'Lélegezz 4-7-8 ritmusban 1 percig'
    ],
    colors: { bgFrom: '#e5e7eb', bgVia: '#f4f4f5', bgTo: '#e2e8f0', accent: '#d97706', accent2: '#f59e0b' }
  },
  fokuszalt: {
    key: 'fokuszalt',
    name: 'Fókuszált',
    description: 'Áramlat – most lehet nagyot haladni.',
    gradient: 'from-indigo-200 via-violet-200 to-fuchsia-200',
    accent: 'bg-indigo-600',
    suggestions: [
      'Kapcsold ki az értesítéseket 30 percre',
      'Dolgozz Pomodoro (25/5) módban',
      'Haladj a legfontosabb mérföldkőn'
    ],
    colors: { bgFrom: '#c7d2fe', bgVia: '#ddd6fe', bgTo: '#f5d0fe', accent: '#4f46e5', accent2: '#7c3aed' }
  },
  "fáradt": {
    key: 'fáradt',
    name: 'Fáradt',
    description: 'Kíméletes üzemmód – kis nyeremények, regenerálódás.',
    gradient: 'from-amber-100 via-yellow-100 to-lime-100',
    accent: 'bg-lime-600',
    suggestions: [
      'Igyál egy pohár vizet',
      'Mozgasd át a vállad és nyakad 2 percig',
      'Válassz egy 2 perces könnyű feladatot'
    ],
    colors: { bgFrom: '#fef3c7', bgVia: '#fef9c3', bgTo: '#ecfccb', accent: '#16a34a', accent2: '#22c55e' }
  }
};

export const DEFAULT_MOOD: MoodKey = 'nyugodt';

export const MOOD_ORDER: MoodKey[] = ['vidam','nyugodt','fokuszalt','stresszes','fáradt'];
