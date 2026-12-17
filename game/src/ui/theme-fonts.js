// The Keeper's faces: a high-contrast serif for titles, a clean sans for body
// text, and a monospace for numbers.

/** The font families. */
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
