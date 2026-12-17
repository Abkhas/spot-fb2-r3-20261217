// Where the ground coat missed, a sliver of bare clay shows.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const groundCoatGap = defineKind(FAMILY.glaze, 'ground-coat-gap', 'Ground-coat gap', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.3, 0.7);
  const y = rect.y + rect.h * stream.range(0.3, 0.7);
  ctx.fillStyle = hsl(34, 0.35, 0.7, 0.8);
  ctx.beginPath();
  ctx.ellipse(x, y, stream.range(1.5, 3.5), stream.range(4, 9), stream.range(-0.6, 0.6), 0, Math.PI * 2);
  ctx.fill();
});
