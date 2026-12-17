// The rival: another hut hunter working the same plate. Every RIVAL_PERIOD
// seconds it takes one slip the player has not found, and the log strikes its
// entry through. Its name is fixed per plate from the plate's seed.
import { RIVAL_PERIOD } from './run.js';
import { logRival } from './log.js';

/** The rival hut's names. */
export const RIVAL_NAMES = [
  'The Slip Sisters',
  'Hut of the Second Firing',
  'The Ash Glazers',
  'Kiln Nine Wanderers',
  'The Crackle Guild',
  'Brick & Bough',
];

/** The rival's name for a plate. */
export function rivalName(plateNumber) {
  return RIVAL_NAMES[plateNumber % RIVAL_NAMES.length];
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
  logRival(run, run.plate.spots[index], index);
  return index;
}
