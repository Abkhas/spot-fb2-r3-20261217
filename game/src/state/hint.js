// The hint: it rings one unfound slip with a dashed circle and costs seconds,
// not a charge alone. Its price is printed on its pill (-10s), it restocks on
// every third find up to a cap, and a spent hint leaves the ring on the panel
// until the player taps it. The ring is the one the brief calls the hint circle.
import { HINT_COST, HINT_MAX, HINT_RESTOCK_EVERY } from './run.js';
import { logTool } from './log.js';

/** Use a hint: spend one charge and HINT_COST seconds, ring a slip. */
export function useHint(run) {
  if (run.over || run.hints <= 0) return -1;
  const index = run.plate.spots.findIndex((spot, i) => !run.found.has(i) && !run.rivalRemoved.has(i) && i !== run.hintAt);
  if (index < 0) return -1;
  run.hints -= 1;
  run.seconds = Math.max(1, run.seconds - HINT_COST);
  run.hintAt = index;
  logTool(run, `hint  -${HINT_COST}s`, 'hint');
  return index;
}

/** A find restocks the hint every third one, up to the cap; returns true when it did. */
export function restockHint(run) {
  if (run.found.size > 0 && run.found.size % HINT_RESTOCK_EVERY === 0 && run.hints < HINT_MAX) {
    run.hints += 1;
    logTool(run, 'hint restocked +1', 'hint');
    return true;
  }
  return false;
}
