// A reed's shadow on the wall falls the other way.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const reedShadow = defineKind(FAMILY.shade, 'reed-shadow', 'Reed shadow', (ctx, rect, stream) => {
  const lean = stream.range(-8, 8);
  const x = rect.x + rect.w * 0.5;
  const y = rect.y + rect.h * 0.2;
  ctx.strokeStyle = hsl(25, 0.15, 0.2, 0.35);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + lean, y + rect.h * 0.5);
  ctx.stroke();
});
