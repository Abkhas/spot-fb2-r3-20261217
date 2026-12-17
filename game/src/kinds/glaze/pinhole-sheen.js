// The sheen of a glazed surface shifts: a highlight moves along it.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const pinholeSheen = defineKind(FAMILY.glaze, 'pinhole-sheen', 'Sheen shift', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.25, 0.75);
  const y = rect.y + rect.h * stream.range(0.2, 0.6);
  const gradient = ctx.createLinearGradient(x, y, x + rect.w * 0.2, y + rect.h * 0.2);
  gradient.addColorStop(0, hsl(45, 0.4, 0.95, 0.35));
  gradient.addColorStop(1, hsl(45, 0.4, 0.95, 0));
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.ellipse(x, y, rect.w * 0.12, rect.h * 0.06, 0.4, 0, Math.PI * 2);
  ctx.fill();
});
