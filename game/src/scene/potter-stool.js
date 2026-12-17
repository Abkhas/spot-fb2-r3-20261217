// A potter's stool: a plank seat on two short legs. Fixed clutter, drawn the
// same on both panels.
import { hsl } from '../core/colour.js';

/** Paint the stool; returns the rect it occupies. */
export function paintStool(ctx) {
  ctx.fillStyle = hsl(28, 0.3, 0.3);
  ctx.fillRect(90, 388, 30, 5);
  ctx.fillRect(94, 393, 4, 14);
  ctx.fillRect(112, 393, 4, 14);
  return { x: 88, y: 386, w: 34, h: 22 };
}
