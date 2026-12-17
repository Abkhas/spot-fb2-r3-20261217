// Pin holes: a scatter of tiny holes in a clay slab, one more or one fewer.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const pinHoles = defineKind(FAMILY.mark, 'pin-holes', 'Pin holes', (ctx, rect, stream) => {
  const n = stream.int(3, 6);
  ctx.fillStyle = hsl(25, 0.3, 0.18, 0.7);
  for (let i = 0; i < n; i += 1) {
    ctx.beginPath();
    ctx.arc(rect.x + rect.w * stream.range(0.15, 0.85), rect.y + rect.h * stream.range(0.15, 0.85), stream.range(0.5, 1.3), 0, Math.PI * 2);
    ctx.fill();
  }
});
