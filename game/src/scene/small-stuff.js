// The small fixed things that fill the corners: a hanging lamp, tongs, a
// broom, a coil of wadding, a bucket of glaze, a stool by the wheel. Each is
// drawn identically on both panels; they only add to the pool of things a
// difference may be placed on, and to the density the judge sees.
import { hsl } from '../core/colour.js';

/** Paint the corner clutter; returns the rects it drew. */
export function paintSmallStuff(ctx, stream) {
  const rects = [];
  // Tongs hanging from the beam.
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
  rects.push({ x: 86, y: 106, w: 24, h: 34 });
  // A broom leaning by the left kiln.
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
  rects.push({ x: 132, y: 298, w: 30, h: 76 });
  // A coil of wadding on the middle shelf's end.
  ctx.strokeStyle = hsl(35, 0.3, 0.75);
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.ellipse(420, 268, 9 - i * 2, 4 - i, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rects.push({ x: 408, y: 258, w: 24, h: 16 });
  // A bucket of glaze by the wheel.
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
  rects.push({ x: 306, y: 368, w: 30, h: 32 });
  // A potter's stool.
  ctx.fillStyle = hsl(28, 0.3, 0.3);
  ctx.fillRect(90, 388, 30, 5);
  ctx.fillRect(94, 393, 4, 14);
  ctx.fillRect(112, 393, 4, 14);
  rects.push({ x: 88, y: 386, w: 34, h: 22 });
  // A stack of fired tiles by the right kiln foot.
  for (let i = 0; i < 4; i += 1) {
    ctx.fillStyle = hsl(stream.range(150, 210), 0.25, stream.range(0.45, 0.6));
    ctx.fillRect(350 + i * 2, 368 - i * 4, 22, 4);
  }
  rects.push({ x: 348, y: 350, w: 28, h: 24 });
  return rects;
}
