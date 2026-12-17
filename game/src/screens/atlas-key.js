// THE KILN WALL's right column: the giant plate count, the key, and the
// archive's facts (differences, slips per plate, kinds, tiers, best streak).
// The count is atlas-key-count.js, the legend atlas-key-legend.js and the facts
// atlas-key-facts.js.
import { ATLAS } from './atlas-geometry.js';
import { drawKeyCount } from './atlas-key-count.js';
import { drawKeyLegend } from './atlas-key-legend.js';
import { drawKeyFacts } from './atlas-key-facts.js';

/** Draw the key column at the wall's right. */
export function drawKey(ctx, bestStreak) {
  const kx = ATLAS.x + ATLAS.cols * (ATLAS.cell + ATLAS.gap) + 40;
  drawKeyCount(ctx, kx);
  drawKeyLegend(ctx, kx);
  drawKeyFacts(ctx, kx, bestStreak);
}
