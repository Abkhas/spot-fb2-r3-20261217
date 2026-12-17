// A teapot's spout tilts up or down from the body.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const spoutTilt = defineKind(FAMILY.form, 'spout-tilt', 'Spout tilt', (ctx, rect, stream) => {
  const tilt = stream.range(-0.5, 0.5);
  ctx.strokeStyle = hsl(30, 0.3, 0.35);
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w * 0.2, rect.y + rect.h * 0.7);
  ctx.quadraticCurveTo(rect.x + rect.w * 0.6, rect.y + rect.h * 0.6 + tilt * rect.h * 0.3, rect.x + rect.w * 0.85, rect.y + rect.h * 0.3 + tilt * rect.h * 0.4);
  ctx.stroke();
});
