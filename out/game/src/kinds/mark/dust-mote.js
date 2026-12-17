// A dust mote drifting in the kiln light: one more pale dot.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const dustMote = defineKind(FAMILY.mark, 'dust-mote', 'Dust mote', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.15, 0.85);
  const y = rect.y + rect.h * stream.range(0.15, 0.85);
  const r = stream.range(0.6, 1.5);
  ctx.fillStyle = hsl(42, 0.5, 0.88, 0.7);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
});
