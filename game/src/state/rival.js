// The rival: THE CRACK WARDEN, chipping unfound flaws away from the same shelf.
// Every RIVAL_PERIOD seconds it takes one slip the player has not found, the
// log strikes its entry through, and the pot at stake drops by the slip's worth
// so the theft is felt in the numbers, not just the picture.
import { RIVAL_PERIOD, BANK_STEP } from './run.js';
import { logRival } from './log.js';
import { NAMES } from '../records/theme.js';
import { soundRival } from './audio.js';

/** The rival's name: one warden, the same on every plate. */
export function rivalName() {
  return NAMES.rival;
}

/** Tick the rival's clock; takes one slip when its timer runs out. */
export function tickRival(run, dt) {
  if (run.over) return null;
  run.rivalNextIn -= dt;
  if (run.rivalNextIn > 0) return null;
  run.rivalNextIn = RIVAL_PERIOD;
  const index = run.plate.spots.findIndex((spot, i) => !run.found.has(i) && !run.rivalRemoved.has(i));
  if (index < 0) return null;
  run.rivalRemoved.add(index);
  // The warden's theft takes the slip's worth out of the pot at stake.
  run.takenPot += BANK_STEP;
  logRival(run, run.plate.spots[index], index, rivalName());
  soundRival();
  return index;
}
