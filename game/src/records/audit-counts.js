// The audit's counting pass: walk every rebuilt plate and count what can be
// wrong: a shared signature, a short plate, a repeated kind, a seed used twice.
import { PLATE_SEEDS } from './plate-catalogue.js';
import { tierOf } from './tiers.js';
import { plateSignature } from './audit-signature.js';

/** Count the audit's facts over the rebuilt plates. */
export function countAudit(plates, usage) {
  const signatures = new Map();
  let duplicatePlates = 0;
  let shortPlates = 0;
  let repeatedKindPlates = 0;
  plates.forEach((plate, index) => {
    const sig = plateSignature(plate);
    if (signatures.has(sig)) duplicatePlates += 1;
    else signatures.set(sig, index);
    if (plate.spots.length !== tierOf(index).diffs) shortPlates += 1;
    const ids = plate.spots.map((spot) => spot.kind.id);
    if (new Set(ids).size !== ids.length) repeatedKindPlates += 1;
  });
  const duplicateSeeds = PLATE_SEEDS.length - new Set(PLATE_SEEDS).size;
  const unusedKinds = [...usage.entries()].filter(([, n]) => n === 0).length;
  return { duplicatePlates, shortPlates, repeatedKindPlates, duplicateSeeds, unusedKinds };
}
