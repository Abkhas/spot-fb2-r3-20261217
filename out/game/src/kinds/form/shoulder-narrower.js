// A vessel's shoulder narrows: its widest line sits higher or lower.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const shoulderNarrower = defineKind(FAMILY.form, 'shoulder-narrower', 'Shoulder narrower', (ctx, rect, stream) => {
  const y = rect.y + rect.h * stream.range(0.25, 0.6);
  ctx.strokeStyle = hsl(30, 0.3, 0.25, 0.6);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w * 0.15, y);
  ctx.quadraticCurveTo(rect.x + rect.w / 2, y - stream.range(2, 8), rect.x + rect.w * 0.85, y);
  ctx.stroke();
});
