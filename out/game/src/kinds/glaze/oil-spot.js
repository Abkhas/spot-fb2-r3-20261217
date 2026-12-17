// An oil-spot glaze: one dark bead more.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const oilSpot = defineKind(FAMILY.glaze, 'oil-spot', 'Oil spot', (ctx, rect, stream) => {
  const n = stream.int(2, 5);
  for (let i = 0; i < n; i += 1) {
    const x = rect.x + rect.w * stream.range(0.2, 0.8);
    const y = rect.y + rect.h * stream.range(0.2, 0.8);
    const r = stream.range(1.5, 3.5);
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
    gradient.addColorStop(0, hsl(30, 0.4, 0.15, 0.8));
    gradient.addColorStop(1, hsl(25, 0.4, 0.3, 0));
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
});
