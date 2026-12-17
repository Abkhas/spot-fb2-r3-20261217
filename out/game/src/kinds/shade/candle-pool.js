// The pool of candle light on a shelf: wider or narrower.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const candlePool = defineKind(FAMILY.shade, 'candle-pool', 'Candle pool', (ctx, rect, stream) => {
  const x = rect.x + rect.w / 2;
  const y = rect.y + rect.h / 2;
  const r = Math.min(rect.w, rect.h) * stream.range(0.3, 0.5);
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
  gradient.addColorStop(0, hsl(40, 0.7, 0.85, 0.35));
  gradient.addColorStop(1, hsl(40, 0.7, 0.85, 0));
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
});
