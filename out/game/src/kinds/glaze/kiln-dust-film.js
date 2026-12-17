// A film of kiln dust settles on the glaze: thicker or thinner.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const kilnDustFilm = defineKind(FAMILY.glaze, 'kiln-dust-film', 'Kiln dust film', (ctx, rect, stream) => {
  ctx.fillStyle = hsl(38, 0.3, 0.7, stream.range(0.08, 0.22));
  ctx.beginPath();
  ctx.ellipse(rect.x + rect.w / 2, rect.y + rect.h / 2, rect.w * 0.45, rect.h * 0.35, stream.range(0, 1), 0, Math.PI * 2);
  ctx.fill();
});
