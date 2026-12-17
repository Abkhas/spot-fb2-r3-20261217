// The archive as a list: every plate's number, seed and name, built once from
// the scale and the plate code. The atlas and the validator both read it, so
// they can never disagree about which plates exist.
import { PLATES } from './scale.js';
import { plateName } from './scale.js';
import { plateNumber, plateSeed } from './plate-code.js';

/** One record per plate, in number order. */
export const PLATE_RECORDS = Array.from({ length: PLATES }, (_, index) => ({
  index,
  number: plateNumber(index),
  seed: plateSeed(index),
  name: plateName(index),
}));

/** Every seed in the archive, for the duplicate check. */
export const PLATE_SEEDS = PLATE_RECORDS.map((record) => record.seed);
