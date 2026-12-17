// The ring around a painted medallion is complete or broken.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const medallionRing = defineKind(FAMILY.form, 'medallion-ring', 'Medallion ring', (ctx, rect, stream) => {
  const cx = rect.x + rect.w / 2;
  const cy = rect.y + rect.h / 2;
  const r = Math.min(rect.w, rect.h) * 0.3;
  const gap = stream.range(0.2, 1.2);
  ctx.strokeStyle = hsl(18, 0.45, 0.4, 0.85);
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(cx, cy, r, gap, Math.PI * 2 - gap);
  ctx.stroke();
});
