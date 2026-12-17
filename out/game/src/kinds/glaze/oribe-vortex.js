// An Oribe-style green vortex: the swirl turns tighter.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const oribeVortex = defineKind(FAMILY.glaze, 'oribe-vortex', 'Oribe vortex', (ctx, rect, stream) => {
  const cx = rect.x + rect.w / 2;
  const cy = rect.y + rect.h / 2;
  const turns = stream.range(1.2, 2.2);
  ctx.strokeStyle = hsl(140, 0.4, 0.4, 0.55);
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 2 * turns; a += 0.2) {
    const r = Math.min(rect.w, rect.h) * 0.3 * (1 - a / (Math.PI * 2 * turns + 1));
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (a === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
});
