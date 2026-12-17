// One shelf row filled edge to edge with vessels, a cone or two and a woven
// basket, so no part of the panel is empty. Returns every rect it drew, the
// pool the differences of this row are placed in.
import { paintVessel } from './vessels.js';
import { paintCone } from './firing-cone.js';
import { paintBasket } from './carrying-basket.js';

/** Fill one shelf row; returns the rects of what stands on it. */
export function paintShelfRow(ctx, stream, shelf) {
  const rects = [];
  let x = shelf.x + 8;
  const end = shelf.x + shelf.w - 8;
  const baseY = shelf.y + 30;
  while (x < end - 18) {
    if (stream.chance(0.14)) {
      rects.push(paintCone(ctx, stream, x, baseY));
      x += 20 + stream.range(2, 8);
    } else if (stream.chance(0.1)) {
      const rect = paintBasket(ctx, stream, x, baseY);
      rects.push(rect);
      x += rect.w + stream.range(4, 12);
    } else {
      const rect = paintVessel(ctx, stream, x, baseY, 44, 34);
      rects.push(rect);
      x += rect.w + stream.range(2, 9);
    }
  }
  return rects;
}
