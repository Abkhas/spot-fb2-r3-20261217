// A tenmoku glaze beads at the foot: one dark bead more.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const tenmokuBead = defineKind(FAMILY.glaze, 'tenmoku-bead', 'Tenmoku bead', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.2, 0.8);
  const y = rect.y + rect.h * 0.75;
  const r = stream.range(1.5, 3.5);
  ctx.fillStyle = hsl(25, 0.5, 0.2, 0.8);
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 1.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hsl(35, 0.4, 0.6, 0.5);
  ctx.beginPath();
  ctx.arc(x - r * 0.3, y - r * 0.4, r * 0.3, 0, Math.PI * 2);
  ctx.fill();
});
