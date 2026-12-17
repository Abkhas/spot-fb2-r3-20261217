// The audit's report lines: one line per promise, so the validator's output
// reads as the archive's own claims next to what was measured.
import { PLATES, DIFFERENCES, scaleLine } from './scale.js';
import { MIN_KINDS } from './audit-min-kinds.js';

/** The printed lines of an audit. */
export function auditLines(counts) {
  return [
    `plates:       ${counts.plates} (need ${PLATES})`,
    `differences:  ${counts.differences} (need ${DIFFERENCES}, ${counts.perPlate} per plate)`,
    `kinds:        ${counts.kinds} (need ${MIN_KINDS})`,
    `duplicates:   plates ${counts.duplicatePlates}, seeds ${counts.duplicateSeeds}`,
    `short plates: ${counts.shortPlates}, repeated kinds on a plate: ${counts.repeatedKindPlates}`,
    `unused kinds: ${counts.unusedKinds}`,
    `scale:        ${scaleLine()}`,
  ];
}
