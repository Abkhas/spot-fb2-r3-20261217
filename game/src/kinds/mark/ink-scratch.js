// A jagged stroke for the mark kinds, seeded so it stays repeatable.
import { hsl } from '../../core/colour.js';

/** A jagged stroke from (x, y) heading in direction (dx, dy) for length. */
export function inkScratch(ctx, x, y, dx, dy, length, stream, hue = 20, alpha = 0.7) {
  ctx.strokeStyle = hsl(hue, 0.25, 0.22, alpha);
  ctx.lineWidth = stream.range(0.5, 1.4);
  ctx.beginPath();
  ctx.moveTo(x, y);
  let cx = x;
  let cy = y;
  const steps = Math.max(2, Math.round(length / 4));
  for (let i = 0; i < steps; i += 1) {
    cx += dx * 4 + stream.range(-1.2, 1.2);
    cy += dy * 4 + stream.range(-1.2, 1.2);
    ctx.lineTo(cx, cy);
  }
  ctx.stroke();
}
