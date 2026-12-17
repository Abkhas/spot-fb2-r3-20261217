// A wrong tap: it costs seconds (the blind loss when the tap had no evidence,
// else the flat wrong-tap cost), breaks the streak, and leaves an x on the
// panel where it landed.
import { WRONG_TAP_COST, blindMissLoss } from './run.js';
import { logMiss } from './log.js';
import { soundMiss } from './audio.js';

/** Resolve a tap that hit nothing; returns {hit: false, loss, blind}. */
export function miss(run, x, y, blind) {
  const loss = blind ? blindMissLoss(run) : WRONG_TAP_COST;
  run.seconds -= loss;
  run.streak = 0;
  // Remember the miss so the panel can show the x where the tap landed.
  run.missedAt = { x, y };
  logMiss(run, loss);
  soundMiss();
  return { hit: false, loss, blind };
}
