// A bit of kiln slag stuck to the glaze: a dark glassy nodule.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const kilnSlag = defineKind(FAMILY.glaze, 'kiln-slag', 'Kiln slag', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.3, 0.7);
  const y = rect.y + rect.h * stream.range(0.3, 0.7);
  const r = stream.range(2, 4);
  ctx.fillStyle = hsl(200, 0.15, 0.18, 0.85);
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * stream.range(0.6, 1), stream.range(0, 1), 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hsl(190, 0.2, 0.55, 0.5);
  ctx.beginPath();
  ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.3, 0, Math.PI * 2);
  ctx.fill();
});
