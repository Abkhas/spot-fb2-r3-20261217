// A band around a vessel gains or loses its second stripe.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const bandStripe = defineKind(FAMILY.motif, 'band-stripe', 'Band stripe', (ctx, rect, stream) => {
  const y = rect.y + stream.range(0.3, 0.7) * rect.h;
  ctx.fillStyle = hsl(18, 0.45, 0.3, 0.9);
  ctx.fillRect(rect.x + rect.w * 0.12, y, rect.w * 0.76, 2);
  if (stream.chance(0.6)) {
    ctx.fillStyle = hsl(44, 0.5, 0.65, 0.9);
    ctx.fillRect(rect.x + rect.w * 0.12, y + 4, rect.w * 0.76, 1);
  }
});
