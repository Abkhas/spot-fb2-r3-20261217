// A bottle's neck is taller or shorter: the collar sits at a new height.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const neckHeight = defineKind(FAMILY.form, 'neck-height', 'Neck height', (ctx, rect, stream) => {
  const h = rect.h * stream.range(0.35, 0.75);
  const cx = rect.x + rect.w / 2;
  ctx.fillStyle = hsl(180, 0.25, 0.45);
  ctx.fillRect(cx - 3, rect.y + rect.h - h, 6, h);
  ctx.fillStyle = hsl(180, 0.25, 0.55);
  ctx.fillRect(cx - 4, rect.y + rect.h - h, 8, 2);
});
