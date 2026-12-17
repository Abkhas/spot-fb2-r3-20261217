// A painted swirl's coil count changes: two turns become three.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const knotSwirl = defineKind(FAMILY.form, 'knot-swirl', 'Knot swirl', (ctx, rect, stream) => {
  const turns = stream.range(1.4, 2.4);
  const cx = rect.x + rect.w / 2;
  const cy = rect.y + rect.h / 2;
  const r = Math.min(rect.w, rect.h) * 0.34;
  ctx.strokeStyle = hsl(205, 0.3, 0.35, 0.8);
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 2 * turns; a += 0.2) {
    const rr = r * (1 - a / (Math.PI * 2 * turns + 0.6));
    const x = cx + Math.cos(a) * rr;
    const y = cy + Math.sin(a) * rr;
    if (a === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
});
