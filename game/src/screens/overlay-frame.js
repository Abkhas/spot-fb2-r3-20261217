// The end overlay's card: the dimmed hunt behind, and a 460 by 224 panel with
// a gold edge, centred. Returns its geometry for the rest of the overlay.
import { THEME } from '../ui/theme.js';
import { roundRect } from '../ui/shapes.js';

/** Draw the dim and the panel; returns {bx, by, bw, bh}. */
export function drawOverlayFrame(ctx, w, h) {
  ctx.fillStyle = 'rgba(18,12,8,0.72)';
  ctx.fillRect(0, 0, w, h);
  const bw = 460;
  const bh = 224;
  const bx = w / 2 - bw / 2;
  const by = h / 2 - bh / 2;
  roundRect(ctx, bx, by, bw, bh, 6);
  ctx.fillStyle = 'rgba(42,28,18,0.96)';
  ctx.fill();
  ctx.strokeStyle = THEME.gold;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  return { bx, by, bw, bh };
}
