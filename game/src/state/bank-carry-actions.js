// The two decisions: BANK saves the pot and ends the earning, CARRY keeps the
// pot at stake for the next slips. Both return the number the HUD shows.
import { carryPot } from './scoring.js';

/** BANK: save the pot and stop earning. */
export function bank(run) {
  if (run.over) return run.bank;
  run.over = true;
  return run.bank;
}

/** CARRY: keep hunting; returns the pot at stake. */
export function carry(run) {
  return carryPot(run);
}
