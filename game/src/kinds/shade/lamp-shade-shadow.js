// The shadow cast by the hanging lamp's shade: its edge moves.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const lampShadeShadow = defineKind(FAMILY.shade, 'lamp-shade-shadow', 'Lamp shade shadow', (ctx, rect, stream) => {
  const y = rect.y + rect.h * stream.range(0.5, 0.85);
  ctx.fillStyle = hsl(25, 0.3, 0.2, 0.25);
  ctx.beginPath();
  ctx.moveTo(rect.x, y);
  ctx.lineTo(rect.x + rect.w, y - stream.range(2, 6));
  ctx.lineTo(rect.x + rect.w, rect.y + rect.h);
  ctx.lineTo(rect.x, rect.y + rect.h);
  ctx.closePath();
  ctx.fill();
});
