// A lumpy filled blob for the mark kinds, seeded so it stays repeatable.
import { hsl } from '../../core/colour.js';

/** A lumpy filled blob around (x, y) with radius r. */
export function inkBlob(ctx, x, y, r, stream, hue = 25, light = 0.25, alpha = 0.75) {
  ctx.fillStyle = hsl(hue, 0.3, light, alpha);
  ctx.beginPath();
  const points = 7;
  for (let i = 0; i <= points; i += 1) {
    const a = (i / points) * Math.PI * 2;
    const rr = r * stream.range(0.55, 1.25);
    const px = x + Math.cos(a) * rr;
    const py = y + Math.sin(a) * rr * stream.range(0.7, 1.1);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}
