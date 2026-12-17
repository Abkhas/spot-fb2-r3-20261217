// One shelf row filled edge to edge with vessels, a cone or two and a woven
// basket, so no part of the panel is empty. Returns every rect it drew, the
// pool the differences of this row are placed in.
import { paintVessel } from './vessels.js';
import { hsl } from '../core/colour.js';

/** Fill one shelf row; returns the rects of what stands on it. */
export function paintShelfRow(ctx, stream, shelf) {
  const rects = [];
  let x = shelf.x + 8;
  const end = shelf.x + shelf.w - 8;
  const baseY = shelf.y + 30;
  while (x < end - 18) {
    if (stream.chance(0.14)) {
      // A firing cone on a stilt.
      const h = stream.range(16, 24);
      ctx.fillStyle = hsl(42, 0.5, 0.7);
      ctx.beginPath();
      ctx.moveTo(x + 4, baseY);
      ctx.quadraticCurveTo(x + stream.range(0, 8), baseY - h * 0.6, x + stream.range(2, 7), baseY - h);
      ctx.quadraticCurveTo(x + 6, baseY - h * 0.5, x + 8, baseY);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = hsl(30, 0.2, 0.3);
      ctx.fillRect(x, baseY, 12, 3);
      rects.push({ x: x - 1, y: baseY - h - 2, w: 14, h: h + 6 });
      x += 20 + stream.range(2, 8);
    } else if (stream.chance(0.1)) {
      // A woven carrying basket.
      const w = stream.range(26, 36);
      const h = stream.range(16, 22);
      ctx.fillStyle = hsl(38, 0.4, 0.48);
      ctx.beginPath();
      ctx.moveTo(x, baseY - h * 0.4);
      ctx.lineTo(x + w, baseY - h * 0.4);
      ctx.lineTo(x + w * 0.82, baseY);
      ctx.lineTo(x + w * 0.18, baseY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = hsl(30, 0.35, 0.3, 0.6);
      ctx.lineWidth = 0.6;
      for (let i = 1; i < 4; i += 1) {
        ctx.beginPath();
        ctx.moveTo(x + i * 5, baseY - h * 0.4);
        ctx.lineTo(x + i * 4.6, baseY);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(x + w / 2, baseY - h * 0.4, w * 0.3, Math.PI, 0);
      ctx.stroke();
      rects.push({ x, y: baseY - h - 4, w, h: h + 4 });
      x += w + stream.range(4, 12);
    } else {
      const rect = paintVessel(ctx, stream, x, baseY, 44, 34);
      rects.push(rect);
      x += rect.w + stream.range(2, 9);
    }
  }
  return rects;
}
