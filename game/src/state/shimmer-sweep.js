// The twist: a band of kiln heat sweeps the right shelf, and the differences
// that sit under it are hidden until it passes. The sweep is a pure function
// of elapsed time, so the drawing and the click test can never disagree.
export const SHIMMER_PERIOD = 9;
export const SHIMMER_WIDTH = 1.3;

/** Where the band's centre is now, as a fraction of the panel width. */
export function shimmerOffset(elapsed) {
  const t = ((elapsed % SHIMMER_PERIOD) + SHIMMER_PERIOD) % SHIMMER_PERIOD;
  const phase = t / SHIMMER_PERIOD;
  // one pass left to right, then a fast return so the sweep never sits still
  return phase < 0.8 ? phase / 0.8 : 1 - (phase - 0.8) / 0.2;
}

/** True when the band covers x (a fraction 0..1) at this elapsed time. */
export function shimmerCovers(elapsed, x) {
  const c = shimmerOffset(elapsed);
  return Math.abs(x - c) < SHIMMER_WIDTH / 2;
}

/** 0..1 strength of the band at x, for feathering its edges. */
export function shimmerStrength(elapsed, x) {
  const d = Math.abs(x - shimmerOffset(elapsed)) / (SHIMMER_WIDTH / 2);
  return Math.max(0, 1 - d * d);
}
