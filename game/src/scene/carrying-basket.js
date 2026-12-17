// A woven carrying basket with a handle, standing on a shelf: where a potter
// keeps the unfired pieces between shelves.
import { hsl } from '../core/colour.js';

/** Paint a basket at x with its base at baseY; returns its rect. */
export function paintBasket(ctx, stream, x, baseY) {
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
  return { x, y: baseY - h - 4, w, h: h + 4 };
}
