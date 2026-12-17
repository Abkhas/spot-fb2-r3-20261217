// The Keeper's one scale, in numbers: 2,592 plates from 108 firings of 24
// plates, 14 proven differences on every plate, and 36,288 differences in all.
// Every other count in the game (the log's slips, the atlas rows, the codex)
// is read from here or counted from the plates themselves, never typed twice.

/** Plates in one firing. */
export const PLATES_PER_FIRING = 24;
/** Firings in the archive. */
export const FIRINGS = 108;
/** Plates in all. */
export const PLATES = PLATES_PER_FIRING * FIRINGS;
/** Proven differences on each plate, on average: the tiers average to this. */
export const DIFFS_PER_PLATE = 14;
/** Proven differences in all. */
export const DIFFERENCES = PLATES * DIFFS_PER_PLATE;

/** The scale as one line for a cover or a report. */
export function scaleLine() {
  return `${PLATES.toLocaleString('en-US')} plates · ${DIFFERENCES.toLocaleString('en-US')} differences · ${DIFFS_PER_PLATE} per plate`;
}

/** A firing's name, e.g. "Firing 07" for firing index 6. */
export function firingName(index) {
  return `Firing ${String(index + 1).padStart(2, '0')}`;
}

/** A plate's name, e.g. "Firing 07 · Plate 13" for the flat plate index. */
export function plateName(plateIndex) {
  const firing = Math.floor(plateIndex / PLATES_PER_FIRING);
  const plate = plateIndex % PLATES_PER_FIRING;
  return `${firingName(firing)} · Plate ${String(plate + 1).padStart(2, '0')}`;
}
