// The blind tap's expected value: what a guess pays times its chance, minus
// what a miss costs times its chance, so the tool bar can print one honest
// number instead of a hunch.
import { BANK_STEP } from './run.js';
import { missLoss } from './scoring-risk.js';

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
