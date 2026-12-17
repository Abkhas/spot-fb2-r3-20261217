// A stack of bowls leans a little further, as if nudged.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const stackLean = defineKind(FAMILY.form, 'stack-lean', 'Stack lean', (ctx, rect, stream) => {
  const lean = stream.range(-0.18, 0.18);
  ctx.strokeStyle = hsl(32, 0.3, 0.32, 0.85);
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 4; i += 1) {
    const y = rect.y + rect.h * (0.4 + i * 0.1);
    const x = rect.x + rect.w * 0.25 + lean * i * 6;
    ctx.beginPath();
    ctx.ellipse(x + rect.w * 0.25, y, rect.w * 0.22, 3, 0, 0, Math.PI);
    ctx.stroke();
  }
});
