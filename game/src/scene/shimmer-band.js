// The shimmer band's body: a warm haze, brightest at the centre and feathered
// at the edges, spanning the panel's height where the band is now.
import { shimmerOffset } from '../state/shimmer-sweep.js';

/** Fill the band across a panel of w by h at elapsed time. */
export function drawShimmerBand(ctx, w, h, elapsed) {
  const centre = shimmerOffset(elapsed) * w;
  const half = (1.3 / 2) * w;
  const x0 = Math.max(0, centre - half);
  const x1 = Math.min(w, centre + half);
  if (x1 <= x0) return;
  const grad = ctx.createLinearGradient(x0, 0, x1, 0);
  grad.addColorStop(0, 'rgba(255,220,160,0)');
  grad.addColorStop(0.5, 'rgba(255,214,150,0.20)');
  grad.addColorStop(1, 'rgba(255,220,160,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(x0, 0, x1 - x0, h);
}
