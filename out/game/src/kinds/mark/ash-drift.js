// An ash drift along a shelf: a soft grey wedge that grew.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const ashDrift = defineKind(FAMILY.mark, 'ash-drift', 'Ash drift', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.2, 0.5);
  const y = rect.y + rect.h * 0.62;
  const w = rect.w * stream.range(0.2, 0.4);
  const h = stream.range(3, 7);
  ctx.fillStyle = hsl(35, 0.12, 0.6, 0.5);
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + w / 2, y - h, x + w, y);
  ctx.closePath();
  ctx.fill();
});
