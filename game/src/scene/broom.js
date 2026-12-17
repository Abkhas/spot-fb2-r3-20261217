// A broom leaning by the left kiln: a handle and a splayed head of straw.
// Fixed clutter, drawn the same on both panels.
import { hsl } from '../core/colour.js';

/** Paint the broom; returns the rect it occupies. */
export function paintBroom(ctx) {
  ctx.strokeStyle = hsl(30, 0.35, 0.32);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(150, 372);
  ctx.lineTo(138, 300);
  ctx.stroke();
  ctx.fillStyle = hsl(42, 0.4, 0.6);
  ctx.beginPath();
  ctx.moveTo(134, 372);
  ctx.lineTo(158, 372);
  ctx.lineTo(150, 330);
  ctx.lineTo(142, 330);
  ctx.closePath();
  ctx.fill();
  return { x: 132, y: 298, w: 30, h: 76 };
}
