// The spiral of a painted dragon's tail turns tighter or looser.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const spiralTail = defineKind(FAMILY.form, 'spiral-tail', 'Spiral tail', (ctx, rect, stream) => {
  const turn = stream.range(0.6, 1.6);
  const cx = rect.x + rect.w / 2;
  const cy = rect.y + rect.h / 2;
  const r = Math.min(rect.w, rect.h) * 0.36;
  ctx.strokeStyle = hsl(20, 0.4, 0.35, 0.85);
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 4 * turn; a += 0.15) {
    const rr = r * (1 - a / (Math.PI * 4 * turn + 0.4));
    const x = cx + Math.cos(a) * rr;
    const y = cy + Math.sin(a) * rr;
    if (a === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
});
