// An iron-brown streak runs down a glaze.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const ironBrownStreak = defineKind(FAMILY.glaze, 'iron-brown-streak', 'Iron-brown streak', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.25, 0.75);
  const y = rect.y + rect.h * 0.2;
  const length = rect.h * stream.range(0.25, 0.5);
  ctx.strokeStyle = hsl(18, 0.4, 0.3, 0.5);
  ctx.lineWidth = stream.range(1.5, 3.5);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + stream.range(-4, 4), y + length / 2, x + stream.range(-3, 3), y + length);
  ctx.stroke();
});
