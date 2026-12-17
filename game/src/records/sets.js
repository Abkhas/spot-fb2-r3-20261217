// The archive's twelve sets: every 216 plates are one named shelf, each with
// its own star rating and its own corner of the kiln wall. The list lives in
// set-list.js; this file says which set a plate is on and how to print stars.
import { SETS } from './set-list.js';

export { SETS };

export const PLATES_PER_SET = 216;

/** The set a plate belongs to. */
export function setOf(plateIndex) {
  return SETS[Math.floor(plateIndex / PLATES_PER_SET) % SETS.length];
}

/** The set's index. */
export function setIndex(plateIndex) {
  return Math.floor(plateIndex / PLATES_PER_SET) % SETS.length;
}

/** Star marks as text, e.g. "★★★☆☆". */
export function starText(stars) {
  return '★'.repeat(stars) + '☆'.repeat(5 - stars);
}
