// Build every plate of the archive from its seed, one at a time, carrying the
// set of kinds already seen so the codex spreads evenly: each plate prefers
// kinds not shown before. Returns the plates and how many times each kind was
// used. A plate that cannot place its full count throws, and the caller fails.
import { PLATE_RECORDS } from './plate-catalogue.js';
import { buildPlate } from '../scene/plate.js';
import { ALL_KINDS } from '../kinds/catalog.js';

/** Build all plates; onProgress(index) is called after each plate. */
export function buildAllPlates(onProgress) {
  const seen = new Set();
  const usage = new Map(ALL_KINDS.map((kind) => [kind.id, 0]));
  const plates = [];
  for (const record of PLATE_RECORDS) {
    const plate = buildPlate(record.seed, seen, record.index);
    for (const spot of plate.spots) {
      seen.add(spot.kind.id);
      usage.set(spot.kind.id, usage.get(spot.kind.id) + 1);
    }
    plates.push(plate);
    if (onProgress) onProgress(record.index);
  }
  return { plates, usage };
}
