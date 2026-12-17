// A paper card with a thin ink border: the ground of every HUD block.
import { roundRect } from './round-rect.js';

/** A paper card with a thin ink border. */
export function paperCard(ctx, x, y, w, h, fill, border) {
  roundRect(ctx, x, y, w, h, 3);
  ctx.fillStyle = fill;
  ctx.fill();
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}
