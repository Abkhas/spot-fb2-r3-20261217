// The arch of a basket handle is higher or lower.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const handleArch = defineKind(FAMILY.form, 'handle-arch', 'Handle arch', (ctx, rect, stream) => {
  const h = rect.h * stream.range(0.2, 0.45);
  const w = rect.w * 0.5;
  ctx.strokeStyle = hsl(30, 0.3, 0.3, 0.85);
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w * 0.25, rect.y + rect.h * 0.6);
  ctx.quadraticCurveTo(rect.x + rect.w / 2, rect.y + rect.h * 0.6 - h * 2, rect.x + rect.w * 0.25 + w, rect.y + rect.h * 0.6);
  ctx.stroke();
});
