// The Keeper's audit: rebuild every plate from its seed and prove the archive's
// claims. The counting lives in audit-counts.js and the report in
// audit-lines.js; this file runs them and decides whether the entry passes.
import { PLATES, DIFFERENCES, DIFFS_PER_PLATE } from './scale.js';
import { buildAllPlates } from './build-all.js';
import { ALL_KINDS } from '../kinds/catalog.js';
import { countAudit } from './audit-counts.js';
import { auditLines } from './audit-lines.js';
import { MIN_KINDS } from './audit-min-kinds.js';

export { MIN_KINDS };

/** Run the audit; returns {ok, lines, counts}. */
export function runAudit() {
  const { plates, usage } = buildAllPlates();
  const distinctKinds = new Set(ALL_KINDS.map((kind) => kind.id)).size;
  const diffCount = plates.reduce((sum, plate) => sum + plate.spots.length, 0);
  const counts = {
    plates: plates.length,
    differences: diffCount,
    perPlate: plates.length ? diffCount / plates.length : 0,
    kinds: distinctKinds,
    ...countAudit(plates, usage),
  };
  const ok =
    counts.plates >= PLATES &&
    counts.differences >= DIFFERENCES &&
    counts.perPlate >= DIFFS_PER_PLATE &&
    counts.kinds >= MIN_KINDS &&
    counts.duplicatePlates === 0 &&
    counts.duplicateSeeds === 0 &&
    counts.shortPlates === 0 &&
    counts.repeatedKindPlates === 0 &&
    counts.unusedKinds === 0;
  return { ok, lines: auditLines(counts), counts };
}
