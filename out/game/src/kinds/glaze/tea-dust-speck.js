// Tea-dust specks: fine gold flecks more or fewer.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const teaDustSpeck = defineKind(FAMILY.glaze, 'tea-dust-speck', 'Tea-dust speck', (ctx, rect, stream) => {
  const n = stream.int(4, 9);
  ctx.fillStyle = hsl(40, 0.6, 0.5, 0.6);
  for (let i = 0; i < n; i += 1) {
    ctx.beginPath();
    ctx.arc(rect.x + stream.range(0, rect.w), rect.y + stream.range(0, rect.h), stream.range(0.4, 1), 0, Math.PI * 2);
    ctx.fill();
  }
});
