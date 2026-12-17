// One brick in a wall is a shade warmer or cooler.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const brickTone = defineKind(FAMILY.shade, 'brick-tone', 'Brick tone', (ctx, rect, stream) => {
  const w = stream.range(10, 18);
  const h = stream.range(4, 7);
  const x = rect.x + rect.w * stream.range(0.15, 0.6);
  const y = rect.y + rect.h * stream.range(0.15, 0.7);
  ctx.fillStyle = hsl(stream.range(8, 20), 0.4, stream.range(0.28, 0.42), 0.9);
  ctx.fillRect(x, y, w, h);
});
