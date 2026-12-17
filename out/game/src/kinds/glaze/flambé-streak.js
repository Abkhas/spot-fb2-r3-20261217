// A flambe streak: a red-to-purple sweep across a vessel.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const flambeStreak = defineKind(FAMILY.glaze, 'flambe-streak', 'Flambe streak', (ctx, rect, stream) => {
  const y = rect.y + rect.h * stream.range(0.3, 0.7);
  const gradient = ctx.createLinearGradient(rect.x, y, rect.x + rect.w, y + 6);
  gradient.addColorStop(0, hsl(355, 0.5, 0.4, 0));
  gradient.addColorStop(0.5, hsl(330, 0.45, 0.4, 0.5));
  gradient.addColorStop(1, hsl(275, 0.4, 0.4, 0));
  ctx.fillStyle = gradient;
  ctx.fillRect(rect.x, y, rect.w, stream.range(3, 8));
});
