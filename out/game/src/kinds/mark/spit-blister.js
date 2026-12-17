// A glaze blister: a small raised bubble with a bright top.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const spitBlister = defineKind(FAMILY.mark, 'spit-blister', 'Spit blister', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.25, 0.75);
  const y = rect.y + rect.h * stream.range(0.25, 0.75);
  const r = stream.range(1.6, 3.6);
  ctx.fillStyle = hsl(40, 0.3, 0.6, 0.6);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hsl(45, 0.5, 0.95, 0.8);
  ctx.beginPath();
  ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.35, 0, Math.PI * 2);
  ctx.fill();
});
