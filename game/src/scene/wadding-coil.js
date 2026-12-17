// A coil of wadding on the middle shelf's end: three nested ellipses of pale
// fibre. Fixed clutter, drawn the same on both panels.
import { hsl } from '../core/colour.js';

/** Paint the coil; returns the rect it occupies. */
export function paintWaddingCoil(ctx) {
  ctx.strokeStyle = hsl(35, 0.3, 0.75);
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.ellipse(420, 268, 9 - i * 2, 4 - i, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  return { x: 408, y: 258, w: 24, h: 16 };
}
