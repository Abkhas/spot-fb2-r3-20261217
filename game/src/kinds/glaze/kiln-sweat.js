// Kiln sweat: a bead of glaze gathered at a shelf contact.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const kilnSweat = defineKind(FAMILY.glaze, 'kiln-sweat', 'Kiln sweat', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.2, 0.8);
  const y = rect.y + rect.h * 0.85;
  const r = stream.range(1.5, 3.5);
  ctx.fillStyle = hsl(150, 0.3, 0.5, 0.6);
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 1.5, 0, 0, Math.PI * 2);
  ctx.fill();
});
