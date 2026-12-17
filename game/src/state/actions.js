// What a tap or a key does to a run, in one place: a correct tap finds a slip
// (tap-hit.js), a wrong tap costs seconds and breaks the streak (tap-miss.js),
// the tools spend their charges, and BANK or CARRY end the earning. The tools
// and the decisions live in their own modules; this one re-exports them so
// callers keep one import for every action.
import { slipAt } from './slip-at.js';
import { hit } from './tap-hit.js';
import { miss } from './tap-miss.js';

export { useLamp, toggleLoupe } from './tool-actions.js';
export { bank, carry } from './bank-carry-actions.js';
export { priceLine, riskLine } from './price-lines.js';

/** A tap at (x, y) in panel units, blind when no slip was known there. */
export function tap(run, x, y, known = null) {
  if (run.over) return { hit: false };
  const index = slipAt(run, x, y);
  const blind = known === null;
  return index >= 0 ? hit(run, index, blind) : miss(run, x, y, blind);
}
