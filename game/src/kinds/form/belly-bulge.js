// A vessel's belly bulges more or less: its widest curve moves.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const bellyBulge = defineKind(FAMILY.form, 'belly-bulge', 'Belly bulge', (ctx, rect, stream) => {
  const cx = rect.x + rect.w * stream.range(0.4, 0.6);
  const cy = rect.y + rect.h * stream.range(0.5, 0.7);
  ctx.strokeStyle = hsl(200, 0.25, 0.35, 0.5);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rect.w * stream.range(0.25, 0.42), rect.h * stream.range(0.25, 0.4), 0, 0, Math.PI);
  ctx.stroke();
});
