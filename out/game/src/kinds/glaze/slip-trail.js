// A trail of slip runs down the glaze: one more drip line.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const slipTrail = defineKind(FAMILY.glaze, 'slip-trail', 'Slip trail', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.2, 0.8);
  ctx.strokeStyle = hsl(36, 0.3, 0.82, 0.55);
  ctx.lineWidth = stream.range(1, 2.2);
  ctx.beginPath();
  ctx.moveTo(x, rect.y + rect.h * 0.15);
  ctx.quadraticCurveTo(x + stream.range(-3, 3), rect.y + rect.h * 0.5, x + stream.range(-2, 2), rect.y + rect.h * 0.85);
  ctx.stroke();
  ctx.fillStyle = hsl(36, 0.3, 0.82, 0.55);
  ctx.beginPath();
  ctx.arc(x, rect.y + rect.h * 0.85, 1.6, 0, Math.PI * 2);
  ctx.fill();
});
