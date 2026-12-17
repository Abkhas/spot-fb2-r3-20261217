// A found slip's log entry, e.g. "ash rings 3 -> 2": the count steps down as
// the slip is found.
import { trimLog } from './log-trim.js';

/** Add a found entry, e.g. "ash rings 3 -> 2". */
export function logFound(run, spot, index) {
  const before = run.plate.spots.length - run.found.size;
  run.log.unshift({ text: `${spot.kind.label} ${before} -> ${before - 1}`, kind: 'found', index });
  trimLog(run);
}
