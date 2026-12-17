// A miss's log entry with its exact cost, so the log and the timer agree.
import { trimLog } from './log-trim.js';

/** Add a miss entry with its exact cost. */
export function logMiss(run, loss) {
  run.log.unshift({ text: `missed slip  -${loss}s`, kind: 'miss' });
  trimLog(run);
}
