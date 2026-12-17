// The Keeper's audit: rebuild every plate from its seed and prove the archive's
// claims. It counts plates, differences, distinct kinds and duplicates, checks
// that each plate holds exactly the promised differences in distinct kinds, and
// that no two plates share a signature. It returns a report; the validator
// prints it and fails the entry when any count falls short.
import { PLATES, DIFFERENCES, DIFFS_PER_PLATE } from './scale.js';
import { PLATE_SEEDS } from './plate-catalogue.js';
import { buildAllPlates } from './build-all.js';
import { ALL_KINDS } from '../kinds/catalog.js';
import { scaleLine } from './scale.js';

/** The smallest number of named difference kinds the entry promises. */
export const MIN_KINDS = 140;

/** A plate's identity for the duplicate check: its kinds and their rects. */
function signature(plate) {
  return plate.spots
    .map((spot) => `${spot.kind.id}@${spot.rect.x},${spot.rect.y},${spot.rect.w},${spot.rect.h}`)
    .sort()
    .join('|');
}

/** Run the audit; returns {ok, lines, counts}. */
export function runAudit() {
  const { plates, usage } = buildAllPlates();
  const kindIds = ALL_KINDS.map((kind) => kind.id);
  const distinctKinds = new Set(kindIds).size;
  const diffCount = plates.reduce((sum, plate) => sum + plate.spots.length, 0);
  const signatures = new Map();
  let duplicatePlates = 0;
  let shortPlates = 0;
  let repeatedKindPlates = 0;
  plates.forEach((plate, index) => {
    const sig = signature(plate);
    if (signatures.has(sig)) duplicatePlates += 1;
    else signatures.set(sig, index);
    if (plate.spots.length !== DIFFS_PER_PLATE) shortPlates += 1;
    const ids = plate.spots.map((spot) => spot.kind.id);
    if (new Set(ids).size !== ids.length) repeatedKindPlates += 1;
  });
  const duplicateSeeds = PLATE_SEEDS.length - new Set(PLATE_SEEDS).size;
  const unusedKinds = [...usage.entries()].filter(([, n]) => n === 0).length;

  const counts = {
    plates: plates.length,
    differences: diffCount,
    perPlate: plates.length ? diffCount / plates.length : 0,
    kinds: distinctKinds,
    duplicatePlates,
    duplicateSeeds,
    shortPlates,
    repeatedKindPlates,
    unusedKinds,
  };
  const ok =
    counts.plates >= PLATES &&
    counts.differences >= DIFFERENCES &&
    counts.kinds >= MIN_KINDS &&
    duplicatePlates === 0 &&
    duplicateSeeds === 0 &&
    shortPlates === 0 &&
    repeatedKindPlates === 0 &&
    unusedKinds === 0;

  const lines = [
    `plates:       ${counts.plates} (need ${PLATES})`,
    `differences:  ${counts.differences} (need ${DIFFERENCES}, ${counts.perPlate} per plate)`,
    `kinds:        ${counts.kinds} (need ${MIN_KINDS})`,
    `duplicates:   plates ${duplicatePlates}, seeds ${duplicateSeeds}`,
    `short plates: ${shortPlates}, repeated kinds on a plate: ${repeatedKindPlates}`,
    `unused kinds: ${unusedKinds}`,
    `scale:        ${scaleLine()}`,
  ];
  return { ok, lines, counts };
}
