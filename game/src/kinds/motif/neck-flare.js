// A vase's neck flare: the rim is wider or narrower.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const neckFlare = defineKind(FAMILY.motif, 'neck-flare', 'Neck flare', (ctx, rect, stream) => {
  const w = rect.w * stream.range(0.2, 0.5);
  const x = rect.x + (rect.w - w) / 2;
  ctx.fillStyle = hsl(150, 0.3, 0.4, 0.85);
  ctx.fillRect(x, rect.y, w, rect.h * 0.12);
  ctx.fillStyle = hsl(150, 0.3, 0.3, 0.9);
  ctx.fillRect(x, rect.y + rect.h * 0.12, w * 0.7, 2);
});
