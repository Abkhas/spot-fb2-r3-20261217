// The shared painter of countable marks: a compact grid of one mark shape,
// drawn in the mismatch rect of the altered panel. The reference panel holds
// the base count, the altered one holds the base count plus or minus delta, so
// the difference is exactly "how many", never "whether".
import { hsl } from '../../core/colour.js';
import { MARK_SHAPES } from './mark-shapes.js';

/** Draw `count` marks of `shape` inside rect, laid out in a small grid. */
export function paintMarks(ctx, rect, shape, count, hue) {
  const draw = MARK_SHAPES[shape] ?? MARK_SHAPES.dot;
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
