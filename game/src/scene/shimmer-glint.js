// The shimmer band's leading edge: a pale glint that reads as the sweep's front,
// on the side the band is moving toward.
import { shimmerOffset } from '../state/shimmer-sweep.js';

/** Draw the glint across a panel of w by h at elapsed time. */
export function drawShimmerGlint(ctx, w, h, elapsed) {
  const centre = shimmerOffset(elapsed) * w;
  const half = (1.3 / 2) * w;
  const x0 = Math.max(0, centre - half);
  const x1 = Math.min(w, centre + half);
  if (x1 <= x0) return;
  const front = shimmerOffset(elapsed) > 0.5 ? x1 : x0;
  const glint = ctx.createLinearGradient(front - 10, 0, front + 10, 0);
  glint.addColorStop(0, 'rgba(255,240,205,0)');
  glint.addColorStop(0.5, 'rgba(255,240,205,0.16)');
  glint.addColorStop(1, 'rgba(255,240,205,0)');
  ctx.fillStyle = glint;
  ctx.fillRect(front - 10, 0, 20, h);
}
