// The shared painter of countable marks: a compact grid of one mark shape,
// drawn in the mismatch rect of the altered panel. The reference panel holds
// the base count, the altered one holds the base count plus or minus delta, so
// the difference is exactly "how many", never "whether".
import { hsl } from '../../core/colour.js';

const SHAPES = {
  dot(ctx, x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  },
  ring(ctx, x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
  },
  square(ctx, x, y, r) {
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  },
  dash(ctx, x, y, r) {
    ctx.fillRect(x - r * 1.6, y - r * 0.5, r * 3.2, r);
  },
  star(ctx, x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const rr = i % 2 === 0 ? r * 1.3 : r * 0.5;
      const px = x + Math.cos(a) * rr;
      const py = y + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  },
  petal(ctx, x, y, r) {
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.2, r * 0.6, 0.5, 0, Math.PI * 2);
    ctx.fill();
  },
  tick(ctx, x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x - r, y);
    ctx.lineTo(x, y + r);
    ctx.lineTo(x + r * 1.4, y - r);
    ctx.stroke();
  },
  triangle(ctx, x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.lineTo(x + r, y + r);
    ctx.lineTo(x - r, y + r);
    ctx.closePath();
    ctx.fill();
  },
};

/** Draw `count` marks of `shape` inside rect, laid out in a small grid. */
export function paintMarks(ctx, rect, shape, count, hue) {
  const draw = SHAPES[shape] ?? SHAPES.dot;
  const cols = Math.min(5, Math.max(3, Math.ceil(Math.sqrt(count))));
  const rows = Math.ceil(count / cols);
  const cellW = rect.w / cols;
  const cellH = rect.h / rows;
  const r = Math.min(cellW, cellH) * 0.22;
  ctx.fillStyle = hsl(hue, 0.4, 0.35);
  ctx.strokeStyle = hsl(hue, 0.4, 0.35);
  ctx.lineWidth = 1;
  for (let i = 0; i < count; i += 1) {
    const cx = rect.x + ((i % cols) + 0.5) * cellW;
    const cy = rect.y + (Math.floor(i / cols) + 0.5) * cellH;
    draw(ctx, cx, cy, r);
  }
}

/** A count kind that draws `picked` marks of one shape in one hue. */
export function countPainter(shape, hue, count) {
  return (ctx, rect) => paintMarks(ctx, rect, shape, count, hue);
}
