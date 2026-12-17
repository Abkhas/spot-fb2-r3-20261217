// Wavering heat lines inside the shimmer band: thin vertical strokes that lean
// with the sine of their height, so the shelf behind them seems to wobble.
import { shimmerOffset, shimmerStrength } from '../state/shimmer-sweep.js';

/** Draw the heat lines across a panel of w by h at elapsed time. */
export function drawShimmerLines(ctx, w, h, elapsed) {
  const centre = shimmerOffset(elapsed) * w;
  const half = (1.3 / 2) * w;
  const x0 = Math.max(0, centre - half);
  const x1 = Math.min(w, centre + half);
  if (x1 <= x0) return;
  const lines = 9;
  ctx.lineWidth = 1;
  for (let i = 0; i < lines; i += 1) {
    const lx = x0 + ((i + 0.5) / lines) * (x1 - x0);
    const sway = Math.sin(elapsed * 5 + i * 1.7) * 2.2;
    ctx.strokeStyle = `rgba(255,236,190,${0.05 + 0.05 * shimmerStrength(elapsed, lx / w)})`;
    ctx.beginPath();
    for (let y = 0; y <= h; y += 8) {
      const wobble = Math.sin(y * 0.05 + elapsed * 6 + i) * 1.6 + sway;
      if (y === 0) ctx.moveTo(lx + wobble, y);
      else ctx.lineTo(lx + wobble, y);
    }
    ctx.stroke();
  }
}
