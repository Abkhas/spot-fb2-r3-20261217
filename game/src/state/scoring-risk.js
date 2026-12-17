// The CARRY risk: what a miss costs, exactly, and what CARRY would lose if a
// miss broke the streak before the next find.
import { BANK_STEP, streakMultiplier } from './run.js';

/** What CARRY loses if a miss breaks the streak before the next find: a step. */
export function carryRisk(run) {
  return Math.round(BANK_STEP * (streakMultiplier(run.streak) - streakMultiplier(0)));
}

/** The exact loss on a miss: the blind-tap cost with the current streak. */
export function missLoss(run) {
  return Math.round(8 * streakMultiplier(run.streak));
}
