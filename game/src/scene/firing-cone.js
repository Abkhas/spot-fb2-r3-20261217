// A firing cone on a stilt, standing on a shelf: the pyrometric cone that tells
// how hot the firing got, with its little clay foot.
import { hsl } from '../core/colour.js';

/** Paint a cone at x with its base at baseY; returns its rect. */
export function paintCone(ctx, stream, x, baseY) {
  const h = stream.range(16, 24);
  ctx.fillStyle = hsl(42, 0.5, 0.7);
  ctx.beginPath();
  ctx.moveTo(x + 4, baseY);
  ctx.quadraticCurveTo(x + stream.range(0, 8), baseY - h * 0.6, x + stream.range(2, 7), baseY - h);
  ctx.quadraticCurveTo(x + 6, baseY - h * 0.5, x + 8, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = hsl(30, 0.2, 0.3);
  ctx.fillRect(x, baseY, 12, 3);
  return { x: x - 1, y: baseY - h - 2, w: 14, h: h + 6 };
}
