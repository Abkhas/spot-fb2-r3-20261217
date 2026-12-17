// The number of dabs in a brush row changes: three dabs become four.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const brushDabs = defineKind(FAMILY.motif, 'brush-dabs', 'Brush dabs', (ctx, rect, stream) => {
  const dabs = stream.int(2, 5);
  const y = rect.y + rect.h * 0.6;
  ctx.fillStyle = hsl(195, 0.35, 0.4, 0.85);
  for (let i = 0; i < dabs; i += 1) {
    ctx.beginPath();
    ctx.ellipse(rect.x + rect.w * (0.2 + i * 0.16), y + (i % 2) * 3, 4, 2.5, 0.2, 0, Math.PI * 2);
    ctx.fill();
  }
});
