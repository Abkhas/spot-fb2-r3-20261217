// The Warden's theft in the log: the slip it took, struck through, so the log
// shows the loss as a crossed-out line and not just a smaller count.
import { trimLog } from './log-trim.js';

/** Strike the entry of a slip the rival took. */
export function logRival(run, spot, index, rival = 'the rival') {
  run.log.unshift({ text: `${spot.kind.label} taken by ${rival}`, kind: 'rival', index, struck: true });
  trimLog(run);
}
