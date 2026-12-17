// Shared ink helpers for the mark kinds: a soft blob and a jagged line, both
// seeded, so speck-like marks look hand-made and stay repeatable.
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
