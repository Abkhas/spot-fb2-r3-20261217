// A thumbprint pressed into the clay.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const thumbprint = defineKind(FAMILY.mark, 'thumbprint', 'Thumbprint', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.3, 0.7);
  const y = rect.y + rect.h * stream.range(0.3, 0.7);
  const w = stream.range(5, 9);
  ctx.strokeStyle = hsl(30, 0.3, 0.32, 0.55);
  ctx.lineWidth = 0.8;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, w - i * 1.3, (w - i * 1.3) * 0.75, 0.4, 0, Math.PI * 2);
    ctx.stroke();
  }
});
