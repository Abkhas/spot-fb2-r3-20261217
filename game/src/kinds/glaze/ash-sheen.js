// Ash turns to sheen where the flame played on the glaze: a bright patch.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const ashSheen = defineKind(FAMILY.glaze, 'ash-sheen', 'Ash sheen', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.3, 0.7);
  const y = rect.y + rect.h * stream.range(0.3, 0.7);
  const r = Math.min(rect.w, rect.h) * stream.range(0.2, 0.4);
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
  gradient.addColorStop(0, hsl(35, 0.5, 0.9, stream.range(0.2, 0.45)));
  gradient.addColorStop(1, hsl(35, 0.5, 0.9, 0));
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
});
