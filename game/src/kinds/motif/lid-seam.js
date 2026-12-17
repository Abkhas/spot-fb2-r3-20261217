// The lid of a covered jar is open or closed: a lid line appears or vanishes.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const lidSeam = defineKind(FAMILY.motif, 'lid-seam', 'Lid seam', (ctx, rect, stream) => {
  const y = rect.y + rect.h * 0.3;
  ctx.strokeStyle = hsl(20, 0.3, 0.2, 0.9);
  ctx.lineWidth = stream.range(1, 2.4);
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w * 0.18, y);
  ctx.lineTo(rect.x + rect.w * 0.82, y + stream.range(-1, 1));
  ctx.stroke();
});
