// Tongs hanging from the beam: two crossed steel arms with a joined jaw.
// Fixed clutter, drawn the same on both panels.
import { hsl } from '../core/colour.js';

/** Paint the tongs; returns the rect they occupy. */
export function paintTongs(ctx) {
  ctx.strokeStyle = hsl(210, 0.08, 0.3);
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(96, 108);
  ctx.lineTo(92, 132);
  ctx.moveTo(100, 108);
  ctx.lineTo(104, 132);
  ctx.moveTo(92, 132);
  ctx.lineTo(98, 138);
  ctx.moveTo(104, 132);
  ctx.lineTo(98, 138);
  ctx.stroke();
  return { x: 86, y: 106, w: 24, h: 34 };
}
