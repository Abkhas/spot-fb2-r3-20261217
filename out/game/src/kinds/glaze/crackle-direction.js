// A crackle runs one way or the other: its line turns across the glaze.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const crackleDirection = defineKind(FAMILY.glaze, 'crackle-direction', 'Crackle direction', (ctx, rect, stream) => {
  const dir = stream.chance(0.5);
  ctx.strokeStyle = hsl(30, 0.25, 0.55, 0.6);
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w * 0.2, rect.y + rect.h * (dir ? 0.2 : 0.8));
  for (let i = 1; i <= 5; i += 1) {
    ctx.lineTo(rect.x + rect.w * (0.2 + i * 0.12), rect.y + rect.h * (dir ? 0.2 + i * 0.1 : 0.8 - i * 0.1) + stream.range(-1.5, 1.5));
  }
  ctx.stroke();
});
