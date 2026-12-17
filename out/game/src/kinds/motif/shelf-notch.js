// A notch cut in a shelf board's edge: one small bite missing.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const shelfNotch = defineKind(FAMILY.motif, 'shelf-notch', 'Shelf notch', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.3, 0.7);
  ctx.fillStyle = hsl(24, 0.3, 0.2);
  ctx.beginPath();
  ctx.moveTo(x, rect.y + rect.h * 0.3);
  ctx.lineTo(x + stream.range(4, 8), rect.y + rect.h * 0.3);
  ctx.lineTo(x + 3, rect.y + rect.h * 0.7);
  ctx.closePath();
  ctx.fill();
});
