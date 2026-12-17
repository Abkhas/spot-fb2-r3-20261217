// Placing a plate's spots: for each picked kind try the bands in order until a
// rect is free. A plate that cannot place its full count throws, and the
// validator fails on that, so a short plate never ships.
import { SPOT_BANDS } from './spot-bands.js';
import { findRect } from './spot-find.js';

/** Place one spot for each kind; returns [{kind, rect}] or throws.
 *  options.slip scales every slip's size, so a high tier draws smaller slips. */
export function placeSpots(stream, kinds, things, options = {}) {
  const slip = options.slip ?? 1;
  const placed = [];
  const spots = [];
  for (const kind of kinds) {
    let rect = null;
    for (const band of SPOT_BANDS) {
      rect = findRect(stream, things, placed, band, slip);
      if (rect) break;
    }
    if (!rect) throw new Error(`no room for ${kind.id}`);
    placed.push(rect);
    spots.push({ kind, rect });
  }
  return spots;
}
