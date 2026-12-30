export const CHAPTERS = Object.freeze([
  { id: 'intro', label: 'Intro', start: 0, end: 0.15 },
  { id: 'proof', label: 'Proof', start: 0.15, end: 0.34 },
  { id: 'discovery', label: 'Position Zero', start: 0.34, end: 0.44 },
  { id: 'calculator', label: 'Calculator', start: 0.44, end: 0.58 },
  { id: 'method', label: 'Method', start: 0.58, end: 0.73 },
  { id: 'services', label: 'Services', start: 0.73, end: 0.91 },
  { id: 'outro', label: 'Outro', start: 0.91, end: 1 },
]);

const isMissing = (value) => value === null || value === undefined || value === '';

/**
 * Clamp an arbitrary value into the 0..1 range. NaN and non-numeric input resolve to 0.
 * @param {number} value
 * @returns {number}
 */
export function clamp01(value) {
  if (isMissing(value)) return 0;
  const n = Number(value);
  if (Number.isNaN(n)) return 0;
  if (n <= 0) return 0;
  if (n >= 1) return 1;
  return n;
}

/**
 * Resolve a global scroll progress into its chapter and the local progress inside that chapter.
 * @param {number} progress
 * @returns {{ progress: number, index: number, chapter: typeof CHAPTERS[number], local: number }}
 */
export function chapterStateAt(progress) {
  const p = clamp01(progress);
  let index = CHAPTERS.length - 1;

  for (let i = 0; i < CHAPTERS.length; i += 1) {
    const chapter = CHAPTERS[i];
    if (p < chapter.end) {
      index = i;
      break;
    }
  }

  const chapter = CHAPTERS[index];
  let local = 0;

  if (chapter) {
    const span = chapter.end - chapter.start;
    if (span > 0) {
      local = clamp01((p - chapter.start) / span);
    } else {
      local = 0;
    }
  }

  return { progress: p, index, chapter, local };
}

/**
 * Look up a chapter entry by its id.
 * @param {string} id
 * @returns {typeof CHAPTERS[number] | undefined}
 */
export function chapterById(id) {
  if (typeof id !== 'string') return undefined;
  return CHAPTERS.find((chapter) => chapter.id === id);
}
