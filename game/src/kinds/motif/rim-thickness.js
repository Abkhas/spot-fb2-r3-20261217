// A bowl's rim band is thicker or thinner than its twin.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const rimThickness = defineKind(FAMILY.motif, 'rim-thickness', 'Rim thickness', (ctx, rect, stream) => {
  const band = stream.range(3, 9);
  const y = rect.y + rect.h * 0.3;
  ctx.fillStyle = hsl(200, 0.25, 0.3, 0.8);
  ctx.fillRect(rect.x + rect.w * 0.12, y, rect.w * 0.76, band);
  ctx.fillStyle = hsl(40, 0.5, 0.75, 0.9);
  ctx.fillRect(rect.x + rect.w * 0.12, y + band, rect.w * 0.76, 1.5);
});
