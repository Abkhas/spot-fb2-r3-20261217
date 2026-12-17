// The Keeper's look: warm kiln tones, gold for what is found, ink for what is
// not, and a paper ground for the codex and the atlas.

export const THEME = {
  ink: '#2a1c12',
  inkSoft: 'rgba(42,28,18,0.62)',
  paper: '#f2e4c8',
  paperDeep: '#e4cfab',
  gold: '#d9a441',
  goldBright: '#f3cf7a',
  goldDeep: '#8a5f1d',
  ember: '#d96b2f',
  emberSoft: 'rgba(217,107,47,0.35)',
  glaze: '#5f8f86',
  glazeDeep: '#2f5550',
  night: '#1b130d',
  nightSoft: 'rgba(27,19,13,0.72)',
  panelEdge: '#7a5223',
  found: '#e8c064',
  lost: '#b5493a',
};

/** The display face: a high-contrast serif for titles, a clean sans for numbers. */
export const FONTS = {
  title: 'Georgia, "Times New Roman", serif',
  body: '"Segoe UI", Helvetica, Arial, sans-serif',
  mono: 'Consolas, "Courier New", monospace',
};

/** A font string for the title face at a size. */
export function titleFont(size, weight = 'bold') {
  return `${weight} ${size}px ${FONTS.title}`;
}

/** A font string for the body face at a size. */
export function bodyFont(size, weight = 'normal') {
  return `${weight} ${size}px ${FONTS.body}`;
}

/** A font string for numbers at a size. */
export function numberFont(size, weight = 'bold') {
  return `${weight} ${size}px ${FONTS.mono}`;
}
