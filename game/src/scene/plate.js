// A plate is the same workshop seen twice: the identical base scene on both
// panels, then one slip painted opaque over the base in the altered panel only.
// The panels are painted by plate-panels.js; this file picks what goes on them.
import { composeScene } from './compose.js';
import { pickKinds, placeSpots } from './spots.js';
import { tierOf } from '../records/tiers.js';
import { affixesFor } from '../kinds/affixes.js';
import { paintPanels } from './plate-panels.js';

/** Build one plate; seen is the set of kind ids shown on earlier plates. */
export function buildPlate(seed, seen = new Set(), plateIndex = 0) {
  const { ctx, things, stream } = composeScene(seed);
  // A plate's tier decides how many differences it holds, how small they are
  // and how many affixes it adds; the archive's promise is the average, and the
  // tiers average to it.
  const tier = tierOf(plateIndex);
  const count = tier.diffs;
  const kinds = pickKinds(stream, count, seen);
  const spots = placeSpots(stream, kinds, things, { slip: tier.slip });
  const affixes = affixesFor(tier, seed);
  const { left, right } = paintPanels(ctx.canvas, spots, affixes, stream);
  return { seed, tier, affixes, left, right, spots };
}
