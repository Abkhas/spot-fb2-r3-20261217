// Writing the record: a full or blocked storage leaves the run alone, so a
// save failure never breaks play.
import { SAVE_KEY } from './save-key.js';

/** Write the record; storage failures never break the run. */
export function writeSave(record) {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(SAVE_KEY, JSON.stringify(record));
  } catch {
    // A full or blocked storage leaves the run alone.
  }
}
