// Wrapped text drawn line by line.
import { label } from './text-label.js';
import { wrapLines } from './text-wrap.js';

/** Draw wrapped text; returns how many lines it took. */
export function paragraph(ctx, text, x, y, font, colour, maxW, lineHeight) {
  const lines = wrapLines(ctx, text, font, maxW);
  lines.forEach((line, i) => label(ctx, line, x, y + i * lineHeight, font, colour));
  return lines.length;
}
