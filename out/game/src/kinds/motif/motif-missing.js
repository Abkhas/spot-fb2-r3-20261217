// One small motif on a vessel's shoulder is missing (a leaf, a dot, a petal).
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const motifMissing = defineKind(FAMILY.motif, 'motif-missing', 'Motif missing', (ctx, rect, stream) => {
  const x = rect.x + stream.range(0.25, 0.75) * rect.w;
  const y = rect.y + stream.range(0.3, 0.7) * rect.h;
  const r = stream.range(2.5, 5);
  ctx.fillStyle = hsl(42, 0.6, 0.65, 0.95);
  ctx.beginPath();
  if (stream.chance(0.5)) {
    ctx.arc(x, y, r, 0, Math.PI * 2);
  } else {
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2;
      ctx.ellipse(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.55, r * 0.3, a, 0, Math.PI * 2);
    }
  }
  ctx.fill();
});
