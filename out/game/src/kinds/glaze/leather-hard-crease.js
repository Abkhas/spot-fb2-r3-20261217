// A crease pressed in the clay before firing still shows under the glaze.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const leatherHardCrease = defineKind(FAMILY.glaze, 'leather-hard-crease', 'Leather-hard crease', (ctx, rect, stream) => {
  const y = rect.y + rect.h * stream.range(0.3, 0.7);
  ctx.strokeStyle = hsl(30, 0.25, 0.4, 0.4);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w * 0.15, y);
  ctx.bezierCurveTo(rect.x + rect.w * 0.4, y + stream.range(-4, 4), rect.x + rect.w * 0.6, y + stream.range(-4, 4), rect.x + rect.w * 0.85, y + stream.range(-3, 3));
  ctx.stroke();
  ctx.strokeStyle = hsl(35, 0.3, 0.6, 0.25);
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w * 0.15, y + 1.5);
  ctx.lineTo(rect.x + rect.w * 0.85, y + 1.5);
  ctx.stroke();
});
