// The flare of a vessel's foot widens or narrows.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const footFlare = defineKind(FAMILY.form, 'foot-flare', 'Foot flare', (ctx, rect, stream) => {
  const spread = stream.range(-6, 8);
  const y = rect.y + rect.h * 0.82;
  ctx.fillStyle = hsl(25, 0.3, 0.28, 0.9);
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w * 0.35, y);
  ctx.lineTo(rect.x + rect.w * 0.5 - spread, y + 5);
  ctx.lineTo(rect.x + rect.w * 0.5 + spread, y + 5);
  ctx.lineTo(rect.x + rect.w * 0.65, y);
  ctx.closePath();
  ctx.fill();
});
