// Hare's-fur streaks: fine brown lines running down a glaze.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const hareFurStreak = defineKind(FAMILY.glaze, 'hare-fur-streak', 'Hare-fur streak', (ctx, rect, stream) => {
  const n = stream.int(3, 7);
  ctx.strokeStyle = hsl(25, 0.35, 0.35, 0.4);
  ctx.lineWidth = 0.7;
  for (let i = 0; i < n; i += 1) {
    const x = rect.x + rect.w * stream.range(0.1, 0.9);
    const y = rect.y + rect.h * stream.range(0.1, 0.4);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + stream.range(-2, 2), y + rect.h * stream.range(0.2, 0.5));
    ctx.stroke();
  }
});
