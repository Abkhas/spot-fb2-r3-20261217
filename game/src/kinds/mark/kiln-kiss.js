// A kiln kiss: a flame-shaped pale patch where a firing flame licked the glaze.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const kilnKiss = defineKind(FAMILY.mark, 'kiln-kiss', 'Kiln kiss', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.25, 0.75);
  const y = rect.y + rect.h * stream.range(0.25, 0.7);
  const h = stream.range(7, 15);
  ctx.fillStyle = hsl(38, 0.55, 0.82, 0.55);
  ctx.beginPath();
  ctx.moveTo(x, y - h);
  ctx.bezierCurveTo(x + h * 0.7, y - h * 0.3, x + h * 0.5, y, x, y);
  ctx.bezierCurveTo(x - h * 0.5, y, x - h * 0.7, y - h * 0.3, x, y - h);
  ctx.fill();
});
