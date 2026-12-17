// A cluster of pinholes in a glaze surface, one hole more or fewer.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const pinholeCluster = defineKind(FAMILY.mark, 'pinhole-cluster', 'Pinhole cluster', (ctx, rect, stream) => {
  const cx = rect.x + rect.w * stream.range(0.35, 0.65);
  const cy = rect.y + rect.h * stream.range(0.35, 0.65);
  const n = stream.int(2, 5);
  ctx.fillStyle = hsl(30, 0.2, 0.15, 0.55);
  for (let i = 0; i < n; i += 1) {
    ctx.beginPath();
    ctx.arc(cx + stream.range(-6, 6), cy + stream.range(-5, 5), stream.range(0.4, 1), 0, Math.PI * 2);
    ctx.fill();
  }
});
