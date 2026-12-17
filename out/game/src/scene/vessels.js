// The vessels that crowd the shelves: jars, bowls, cups, teapots, bottles and
// stacked plates, each with a body, a glazed belly, a rim shine and a painted
// band. Drawn from a seeded stream so every plate's shelf differs, and every
// vessel returns the rect it occupies so spots can be placed on it.
import { hsl } from '../core/colour.js';
import { GLAZES } from '../core/palette.js';

const SHAPES = ['jar', 'bowl', 'cup', 'bottle', 'teapot', 'plate-stack'];

/** Draw one vessel standing at (x, baseY); returns {x, y, w, h}. */
export function paintVessel(ctx, stream, x, baseY, maxW, maxH) {
  const shape = stream.pick(SHAPES);
  const w = Math.min(maxW, stream.range(26, maxW));
  const h = Math.min(maxH, stream.range(24, maxH));
  const glaze = stream.pick(GLAZES);
  const left = x;
  const top = baseY - h;
  const cx = left + w / 2;

  const body = ctx.createLinearGradient(left, 0, left + w, 0);
  body.addColorStop(0, hsl(glaze.h, glaze.s, glaze.l - 0.12));
  body.addColorStop(0.45, hsl(glaze.h, glaze.s, glaze.l + 0.1));
  body.addColorStop(1, hsl(glaze.h, glaze.s, glaze.l - 0.16));
  ctx.fillStyle = body;
  ctx.beginPath();
  if (shape === 'bowl') {
    ctx.moveTo(left, top + h * 0.35);
    ctx.quadraticCurveTo(cx, top + h * 1.15, left + w, top + h * 0.35);
    ctx.lineTo(left + w * 0.86, top + h * 0.2);
    ctx.lineTo(left + w * 0.14, top + h * 0.2);
  } else if (shape === 'cup') {
    ctx.moveTo(left + w * 0.08, top + h * 0.15);
    ctx.lineTo(left + w * 0.92, top + h * 0.15);
    ctx.quadraticCurveTo(cx, top + h * 1.05, left + w * 0.3, top + h);
    ctx.lineTo(left + w * 0.7, top + h);
  } else if (shape === 'bottle') {
    ctx.moveTo(cx - w * 0.12, top);
    ctx.lineTo(cx - w * 0.1, top + h * 0.4);
    ctx.quadraticCurveTo(left, top + h * 0.55, left, top + h);
    ctx.lineTo(left + w, top + h);
    ctx.quadraticCurveTo(left + w, top + h * 0.55, cx + w * 0.1, top + h * 0.4);
    ctx.lineTo(cx + w * 0.12, top);
  } else if (shape === 'teapot') {
    ctx.moveTo(left, top + h * 0.6);
    ctx.quadraticCurveTo(left + w * 0.5, top - h * 0.1, left + w, top + h * 0.6);
    ctx.quadraticCurveTo(left + w * 0.5, top + h * 1.2, left, top + h * 0.6);
  } else if (shape === 'plate-stack') {
    for (let i = 0; i < 4; i += 1) {
      ctx.ellipse(cx, baseY - 5 - i * 6, w / 2, 4, 0, 0, Math.PI);
    }
  } else {
    ctx.moveTo(left + w * 0.2, top);
    ctx.quadraticCurveTo(left - w * 0.05, top + h * 0.4, left + w * 0.1, top + h);
    ctx.lineTo(left + w * 0.9, top + h);
    ctx.quadraticCurveTo(left + w * 1.05, top + h * 0.4, left + w * 0.8, top);
    ctx.closePath();
  }
  ctx.fill();
  if (shape !== 'plate-stack') {
    ctx.fillStyle = hsl(glaze.h, glaze.s, glaze.l + 0.28, 0.35);
    ctx.beginPath();
    ctx.ellipse(left + w * 0.34, top + h * 0.45, w * 0.1, h * 0.22, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = hsl(glaze.h, glaze.s, glaze.l - 0.2, 0.5);
    ctx.fillRect(left + w * 0.06, top + h * 0.68, w * 0.88, 2);
    ctx.strokeStyle = hsl(30, 0.4, 0.28, 0.5);
    ctx.lineWidth = 0.6;
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.arc(left + w * stream.range(0.2, 0.8), top + h * stream.range(0.3, 0.8), stream.range(1, 3), 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  return { x: left, y: top, w, h };
}
