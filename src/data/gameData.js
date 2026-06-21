export const THEMES = {
  nature: {
    name: 'Nature',
    icon: '🌿',
    preview: ['🌿', '🌸', '🦋', '🌾', '🌻', '🍄'],
    cards: ['🌿', '🌸', '🦋', '🌾', '🌻', '🍄', '🌺', '🍀', '🌴', '🌵', '🪴', '🌼', '🌙', '🍃', '🌊'],
  },
  ocean: {
    name: 'Ocean',
    icon: '🌊',
    preview: ['🐠', '🐙', '🦀', '🐬', '🦑', '🐡'],
    cards: ['🐠', '🐙', '🦀', '🐬', '🦑', '🐡', '🦞', '🐟', '🐳', '🦈', '🐚', '🪸', '🐋', '🦭', '🫧'],
  },
  animals: {
    name: 'Animals',
    icon: '🦁',
    preview: ['🦊', '🐻', '🐼', '🦁', '🐯', '🦒'],
    cards: ['🦊', '🐻', '🐼', '🦁', '🐯', '🦒', '🦓', '🐘', '🦏', '🦛', '🐪', '🦘', '🐆', '🦬', '🦌'],
  },
  abstract: {
    name: 'Abstract',
    icon: '◆',
    preview: ['⭐', '🔺', '💎', '♠', '♣', '♥'],
    cards: ['⭐', '🔺', '💎', '♠', '♣', '♥', '♦', '✦', '☀️', '🌙', '⚡', '❄️', '🔥', '💧', '🌈'],
  },
};

export const DIFFICULTIES = {
  beginner: {
    key: 'beginner',
    name: 'Beginner',
    pairs: 6,
    cols: 4,
    gridLabel: '4 × 3',
    defaultTimer: 90,
    label: '6 pairs · 4 × 3 grid',
    description: 'Relax and take your time. No pressure.',
    starThresholds: [0, 2, 5],
  },
  intermediate: {
    key: 'intermediate',
    name: 'Intermediate',
    pairs: 8,
    cols: 4,
    gridLabel: '4 × 4',
    defaultTimer: 120,
    label: '8 pairs · 4 × 4 grid',
    description: 'A bit more challenge.',
    starThresholds: [0, 3, 7],
  },
  advanced: {
    key: 'advanced',
    name: 'Advanced',
    pairs: 15,
    cols: 6,
    gridLabel: '6 × 5',
    defaultTimer: 90,
    label: '15 pairs · 6 × 5 grid',
    description: 'Beat the clock. Every second counts.',
    starThresholds: [0, 5, 11],
  },
};

export function shuffleCards(theme, pairs) {
  const pool = THEMES[theme].cards.slice(0, pairs);
  const doubled = [...pool, ...pool];
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled.map((emoji, index) => ({ id: index, emoji, matched: false }));
}

export function calcStars(difficulty, mismatches) {
  const [perfect, good] = DIFFICULTIES[difficulty].starThresholds;
  if (mismatches <= perfect) return 3;
  if (mismatches <= good) return 2;
  return 1;
}

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}
