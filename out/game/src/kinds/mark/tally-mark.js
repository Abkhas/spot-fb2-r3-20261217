// A potter's tally mark on a shelf edge: one stroke short or long.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const tallyMark = defineKind(FAMILY.mark, 'tally-mark', 'Tally mark', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.2, 0.7);
  const y = rect.y + rect.h * 0.7;
  ctx.strokeStyle = hsl(25, 0.35, 0.3, 0.8);
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 4; i += 1) {
    const h = i === 3 ? stream.range(4, 10) : 7;
    ctx.beginPath();
    ctx.moveTo(x + i * 3, y);
    ctx.lineTo(x + i * 3, y - h);
    ctx.stroke();
  }
});
