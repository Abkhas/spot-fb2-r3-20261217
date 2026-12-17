// What the screens read off a run: the seconds left, the slips still out there,
// and how far the hunt has got. Pure reads; nothing here changes the run.
import { streakMultiplier } from './streak-tiers.js';
import { BLIND_TAP_COST } from './run-constants.js';

/** The exact loss if a blind tap misses now: the blind cost times the multiplier. */
export function blindMissLoss(run) {
  return Math.round(BLIND_TAP_COST * streakMultiplier(run.streak));
}

/** Seconds left, floored at zero. */
export function secondsLeft(run) {
  return Math.max(0, Math.ceil(run.seconds));
}

/** How many slips are still unfound and not taken by the rival. */
export function remaining(run) {
  return run.plate.spots.filter((spot, i) => !run.found.has(i) && !run.rivalRemoved.has(i)).length;
}

/** Found slips as a fraction of all slips, 0..1. */
export function progress(run) {
  return run.plate.spots.length ? run.found.size / run.plate.spots.length : 0;
}
