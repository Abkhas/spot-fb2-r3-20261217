// A chip out of a vessel's rim: a small bite of the edge is gone.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const chipEdge = defineKind(FAMILY.mark, 'chip-edge', 'Chip edge', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.25, 0.75);
  const y = rect.y + rect.h * 0.12;
  const r = stream.range(2, 4.5);
  ctx.fillStyle = hsl(35, 0.3, 0.82, 0.95);
  ctx.beginPath();
  ctx.moveTo(x - r, y);
  ctx.lineTo(x - r * 0.3, y + r);
  ctx.lineTo(x + r * 0.5, y + r * 0.7);
  ctx.lineTo(x + r, y);
  ctx.closePath();
  ctx.fill();
});
