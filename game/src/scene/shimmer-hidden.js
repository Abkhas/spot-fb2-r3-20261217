// Whether the shimmer hides a slip: the click test that must agree with what
// the eye sees, since both read the same sweep.
import { shimmerOffset } from '../state/shimmer-sweep.js';

/** True when the shimmer hides a spot at rect (in panel units) now. */
export function hiddenByShimmer(rect, w, elapsed) {
  const centre = shimmerOffset(elapsed) * w;
  const spotCentre = rect.x + rect.w / 2;
  return Math.abs(spotCentre - centre) < (1.3 / 2) * w - rect.w / 2;
}
