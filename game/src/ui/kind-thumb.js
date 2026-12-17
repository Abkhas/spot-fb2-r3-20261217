// A kind's thumbnail: a small square of paper with a glyph in the family's
// colour, the shape of the glyph telling the family apart at a glance. The
// glyph is thumb-glyph.js.
import { THEME } from './theme.js';
import { roundRect } from './shapes.js';
import { FAMILY_COLOUR } from './family-colour.js';
import { thumbGlyph } from './thumb-glyph.js';

/** Draw a kind's mark inside a box at (x, y), size s, in its family colour. */
export function drawThumb(ctx, x, y, s, kind) {
  const colour = FAMILY_COLOUR[kind.family] ?? THEME.gold;
  roundRect(ctx, x, y, s, s, 2);
  ctx.fillStyle = 'rgba(42,28,18,0.08)';
  ctx.fill();
  ctx.fillStyle = colour;
  thumbGlyph(ctx, x + s / 2, y + s / 2, s, kind);
}
