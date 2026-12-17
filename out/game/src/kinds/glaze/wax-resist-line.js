// A wax-resist line keeps the glaze off: a pale bare line shows through.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const waxResistLine = defineKind(FAMILY.glaze, 'wax-resist-line', 'Wax-resist line', (ctx, rect, stream) => {
  const y = rect.y + rect.h * stream.range(0.3, 0.7);
  ctx.strokeStyle = hsl(36, 0.3, 0.82, 0.7);
  ctx.lineWidth = stream.range(1, 2.5);
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w * 0.1, y);
  for (let i = 1; i <= 6; i += 1) ctx.lineTo(rect.x + rect.w * (0.1 + i * 0.13), y + stream.range(-1.5, 1.5));
  ctx.stroke();
});
