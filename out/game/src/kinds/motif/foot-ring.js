// A vessel's foot ring appears, or its height changes.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const footRing = defineKind(FAMILY.motif, 'foot-ring', 'Foot ring', (ctx, rect, stream) => {
  const h = stream.range(2, 7);
  const w = rect.w * stream.range(0.4, 0.7);
  const x = rect.x + (rect.w - w) / 2;
  const y = rect.y + rect.h * 0.86;
  ctx.fillStyle = hsl(25, 0.3, 0.25, 0.9);
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = hsl(35, 0.4, 0.75, 0.5);
  ctx.fillRect(x, y + h, w, 1);
});
