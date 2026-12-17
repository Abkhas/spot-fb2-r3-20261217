// A plate's identity is its number, 1-based as a hunter sees it, and its seed
// is a pure function of that number: plate 1 is always the same workshop, so
// the codex, the atlas and the hunt agree about every plate.
import { PLATES } from './scale.js';
import { mixSeed } from '../core/random.js';

/** The seed constant of the archive's plates. */
const PLATE_SALT = 0x5eed_91a2;

/** The 1-based number of a 0-based plate index. */
export function plateNumber(index) {
  return index + 1;
}

/** The 0-based index of a 1-based plate number. */
export function plateIndex(number) {
  return number - 1;
}

/** The seed for a 0-based plate index. */
export function plateSeed(index) {
  return mixSeed(PLATE_SALT, plateNumber(index)) >>> 0;
}

/** Whether a plate number exists in the archive. */
export function hasPlate(number) {
  return Number.isInteger(number) && number >= 1 && number <= PLATES;
}
