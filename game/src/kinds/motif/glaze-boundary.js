// The boundary where one glaze meets another moves up or down.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const glazeBoundary = defineKind(FAMILY.motif, 'glaze-boundary', 'Glaze boundary', (ctx, rect, stream) => {
  const y = rect.y + rect.h * stream.range(0.35, 0.65);
  ctx.fillStyle = hsl(200, 0.3, 0.42);
  ctx.fillRect(rect.x, y, rect.w, rect.y + rect.h - y);
  ctx.fillStyle = hsl(30, 0.4, 0.35, 0.7);
  ctx.fillRect(rect.x, y - 1, rect.w, 1.6);
});
