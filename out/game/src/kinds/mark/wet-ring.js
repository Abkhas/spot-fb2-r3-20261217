// A wet ring left by a cup on the workbench: a faint circle, larger or smaller.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const wetRing = defineKind(FAMILY.mark, 'wet-ring', 'Wet ring', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.3, 0.7);
  const y = rect.y + rect.h * stream.range(0.3, 0.7);
  const r = stream.range(4, 9);
  ctx.strokeStyle = hsl(200, 0.2, 0.4, 0.28);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(x, y, r, stream.range(0, 1), Math.PI * stream.range(1.4, 1.9));
  ctx.stroke();
});
