// The arch of a kiln mouth is taller or lower.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const kilnMouthArch = defineKind(FAMILY.form, 'kiln-mouth-arch', 'Kiln mouth arch', (ctx, rect, stream) => {
  const h = rect.h * stream.range(0.3, 0.6);
  const w = rect.w * 0.5;
  const x = rect.x + rect.w / 2;
  const y = rect.y + rect.h * 0.7;
  ctx.fillStyle = hsl(18, 0.4, 0.2, 0.85);
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y);
  ctx.lineTo(x - w / 2, y - h * 0.5);
  ctx.quadraticCurveTo(x, y - h, x + w / 2, y - h * 0.5);
  ctx.lineTo(x + w / 2, y);
  ctx.closePath();
  ctx.fill();
});
