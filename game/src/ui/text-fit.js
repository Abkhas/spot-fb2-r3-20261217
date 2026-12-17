// A fitting helper so no label is ever cut off: it shrinks the size until the
// string fits its width.
import { label } from './text-label.js';

/** Draw text, shrinking the size until it fits maxW; returns the font used. */
export function fitLabel(ctx, text, x, y, size, fontOf, colour, maxW, align = 'left', baseline = 'alphabetic') {
  let s = size;
  let font = fontOf(s);
  ctx.font = font;
  while (s > 6 && ctx.measureText(text).width > maxW) {
    s -= 1;
    font = fontOf(s);
    ctx.font = font;
  }
  label(ctx, text, x, y, font, colour, align, baseline);
  return font;
}
