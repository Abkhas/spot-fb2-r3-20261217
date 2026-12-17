// The roof beam and the hanging lamp that frame the top of the workshop.
// Fixed scenery, drawn the same on both panels.
import { hsl } from '../core/colour.js';

/** Paint the beam and the lamp. */
export function paintCeiling(ctx) {
  ctx.fillStyle = hsl(22, 0.32, 0.24);
  ctx.fillRect(0, 96, 458, 7);
  ctx.fillStyle = hsl(30, 0.3, 0.38);
  ctx.fillRect(0, 103, 458, 2);
  ctx.fillStyle = hsl(25, 0.3, 0.3);
  ctx.fillRect(224, 105, 3, 18);
  ctx.fillStyle = hsl(42, 0.5, 0.6);
  ctx.beginPath();
  ctx.moveTo(210, 123);
  ctx.lineTo(241, 123);
  ctx.lineTo(234, 138);
  ctx.lineTo(217, 138);
  ctx.closePath();
  ctx.fill();
}
