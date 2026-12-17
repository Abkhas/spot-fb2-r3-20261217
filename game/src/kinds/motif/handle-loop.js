// A jar's handle loop changes: a tall loop becomes a squat one, or two become one.
import { defineKind, FAMILY } from '../define.js';
import { INK } from '../../core/palette.js';

export const handleLoop = defineKind(FAMILY.motif, 'handle-loop', 'Handle loop', (ctx, rect, stream) => {
  const side = stream.chance(0.5) ? -1 : 1;
  const x = rect.x + rect.w / 2 + side * rect.w * 0.34;
  const y = rect.y + rect.h * 0.35;
  const loopW = stream.range(10, 16);
  const loopH = stream.range(12, 26);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.ellipse(x, y, loopW, loopH, 0, -Math.PI / 2, Math.PI / 2, side < 0);
  ctx.stroke();
  if (stream.chance(0.5)) {
    ctx.beginPath();
    ctx.ellipse(x, y + loopH * 0.9, loopW * 0.7, loopH * 0.6, 0, -Math.PI / 2, Math.PI / 2, side < 0);
    ctx.stroke();
  }
});
