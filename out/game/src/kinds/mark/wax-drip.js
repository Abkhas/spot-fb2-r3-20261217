// A wax drip from a candle: one teardrop hanging lower.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const waxDrip = defineKind(FAMILY.mark, 'wax-drip', 'Wax drip', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.25, 0.75);
  const y = rect.y + rect.h * 0.2;
  const length = stream.range(5, 14);
  ctx.fillStyle = hsl(45, 0.6, 0.8, 0.9);
  ctx.beginPath();
  ctx.moveTo(x - 2, y);
  ctx.quadraticCurveTo(x - 3, y + length, x, y + length + 2);
  ctx.quadraticCurveTo(x + 3, y + length, x + 2, y);
  ctx.closePath();
  ctx.fill();
});
