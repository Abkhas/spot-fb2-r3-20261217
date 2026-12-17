// A knot hole in a shelf board, darker than the grain around it.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const knotHole = defineKind(FAMILY.motif, 'knot-hole', 'Knot hole', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.3, 0.7);
  const y = rect.y + rect.h * stream.range(0.3, 0.7);
  const r = stream.range(2, 5);
  ctx.fillStyle = hsl(25, 0.35, 0.22);
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 0.7, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = hsl(30, 0.35, 0.4, 0.6);
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.ellipse(x, y, r + 2, r * 0.7 + 2, 0.4, 0, Math.PI * 2);
  ctx.stroke();
});
