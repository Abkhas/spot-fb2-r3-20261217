// A bucket of glaze by the wheel: a tapered pail with a bright surface. Fixed
// clutter, drawn the same on both panels.
import { hsl } from '../core/colour.js';

/** Paint the bucket; returns the rect it occupies. */
export function paintGlazeBucket(ctx) {
  ctx.fillStyle = hsl(150, 0.3, 0.4);
  ctx.beginPath();
  ctx.moveTo(308, 372);
  ctx.lineTo(334, 372);
  ctx.lineTo(330, 398);
  ctx.lineTo(312, 398);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = hsl(150, 0.25, 0.55, 0.7);
  ctx.beginPath();
  ctx.ellipse(321, 372, 13, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  return { x: 306, y: 368, w: 30, h: 32 };
}
