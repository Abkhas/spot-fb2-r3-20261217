// The CARRY pot: what the run would hold if every remaining slip were found,
// the bank plus each slip's step at the current streak, less the Warden's take.
import { BANK_STEP, streakMultiplier } from './run.js';

/** What CARRY pays if every remaining slip is found: the pot plus its growth. */
export function carryPot(run) {
  const left = run.plate.spots.length - run.found.size;
  return Math.round(run.bank + left * BANK_STEP * streakMultiplier(run.streak) - run.takenPot);
}
