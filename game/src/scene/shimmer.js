// The kiln heat shimmer, drawn over the altered shelf: a soft vertical band of
// warm haze with wavering edges that slides across the panel. It is a pure
// function of the elapsed time, so the band the eye sees is the band the click
// test hides (state/shimmer-sweep.js holds the maths; this file only paints).
import { shimmerStrength, SHIMMER_PERIOD } from '../state/shimmer-sweep.js';
import { drawShimmerBand } from './shimmer-band.js';
import { drawShimmerLines } from './shimmer-lines.js';
import { drawShimmerGlint } from './shimmer-glint.js';

/** Draw the shimmer band across a panel of w by h at elapsed time. */
export function drawShimmer(ctx, w, h, elapsed) {
  ctx.save();
  drawShimmerBand(ctx, w, h, elapsed);
  drawShimmerLines(ctx, w, h, elapsed);
  drawShimmerGlint(ctx, w, h, elapsed);
  ctx.restore();
  // The period is a public fact of the twist: the HUD names it.
  return SHIMMER_PERIOD;
}

export { shimmerStrength };

/** True when the shimmer hides a spot at rect (in panel units) now. */
export { hiddenByShimmer } from './shimmer-hidden.js';
