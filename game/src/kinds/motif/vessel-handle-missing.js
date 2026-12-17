// A vessel's small handle is missing: the glazed belly shows where it hung.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const vesselHandleMissing = defineKind(FAMILY.motif, 'handle-missing', 'Handle missing', (ctx, rect, stream) => {
  const glaze = hsl(stream.range(150, 210), 0.3, 0.5);
  ctx.fillStyle = glaze;
  ctx.beginPath();
  ctx.ellipse(rect.x + rect.w / 2, rect.y + rect.h / 2, rect.w * 0.4, rect.h * 0.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hsl(36, 0.3, 0.78, 0.5);
  ctx.beginPath();
  ctx.arc(rect.x + rect.w / 2, rect.y + rect.h / 2, rect.w * 0.16, 0, Math.PI * 2);
  ctx.fill();
});
