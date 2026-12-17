// A vessel's shoulders tilt: one side higher than the other.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const shoulderTilt = defineKind(FAMILY.form, 'shoulder-tilt', 'Shoulder tilt', (ctx, rect, stream) => {
  const tilt = stream.range(-6, 6);
  const y = rect.y + rect.h * 0.42;
  ctx.strokeStyle = hsl(30, 0.35, 0.35, 0.8);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w * 0.18, y - tilt);
  ctx.quadraticCurveTo(rect.x + rect.w / 2, y - 4, rect.x + rect.w * 0.82, y + tilt);
  ctx.stroke();
});
