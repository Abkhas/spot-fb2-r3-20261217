// The BANK side: what the bank saves now, and what CARRY gains over it if the
// plate clears.

import { carryPot } from './scoring-pot.js';

/** What BANK saves now. */
export function bankNow(run) {
  return run.bank;
}

/** What CARRY gains over BANK if the plate clears: the pot minus the bank. */
export function carryGain(run) {
  return carryPot(run) - bankNow(run);
}
