// The priced decision: BANK saves what the bank holds and ends the run's
// earning; CARRY stakes it on finishing the plate. The numbers shown are the
// exact numbers the code applies, so the decision is never a surprise.
import { BANK_STEP, streakMultiplier } from './run.js';

/** What CARRY pays if every remaining slip is found: the pot plus its growth. */
export function carryPot(run) {
  const left = run.plate.spots.length - run.found.size;
  return Math.round(run.bank + left * BANK_STEP * streakMultiplier(run.streak));
}

/** What BANK saves now. */
export function bankNow(run) {
  return run.bank;
}

/** What CARRY loses if a miss breaks the streak before the next find: a step. */
export function carryRisk(run) {
  return Math.round(BANK_STEP * (streakMultiplier(run.streak) - streakMultiplier(0)));
}

/** The exact loss on a miss: the blind-tap cost with the current streak. */
export function missLoss(run) {
  return Math.round(8 * streakMultiplier(run.streak));
}

/** The blind tap's expected value: the pot a hit pays times its chance, minus the miss cost times its chance. */
export function blindTapEv(run) {
  const left = Math.max(1, run.plate.spots.length - run.found.size - run.rivalRemoved.size);
  const hitPays = Math.round(BANK_STEP / 2);
  const hitChance = 1 / left;
  const missChance = (left - 1) / left;
  const loss = missLoss(run);
  // A tap finds the slip or does not; a blind hit banks half a step and a
  // blind miss costs the blind loss. A miss is possible only while more than
  // one slip is left, so with one left the EV is exactly what the hit pays.
  if (left === 1) return hitPays;
  return hitChance * hitPays - missChance * loss;
}

/** Whether a blind tap is worth it: its expected value is positive. */
export function blindTapWorthIt(run) {
  return blindTapEv(run) > 0;
}
