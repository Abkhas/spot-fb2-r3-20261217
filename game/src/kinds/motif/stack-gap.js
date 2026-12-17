// In a stack of bowls the gap between two of them changes.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const stackGap = defineKind(FAMILY.motif, 'stack-gap', 'Stack gap', (ctx, rect, stream) => {
  const gap = stream.range(3, 10);
  const y = rect.y + rect.h * 0.5;
  ctx.fillStyle = hsl(38, 0.3, 0.55, 0.9);
  ctx.fillRect(rect.x + rect.w * 0.15, y, rect.w * 0.7, gap);
  ctx.fillStyle = hsl(25, 0.35, 0.28, 0.7);
  ctx.fillRect(rect.x + rect.w * 0.15, y + gap, rect.w * 0.7, 2);
});
