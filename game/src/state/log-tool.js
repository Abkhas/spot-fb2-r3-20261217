// A tool's log entry, e.g. "UV lamp  +10s"; the tool names its kind so the log
// can colour it.
import { trimLog } from './log-trim.js';

/** Add a tool entry, e.g. "UV lamp  +10s"; tool names its kind for the colour. */
export function logTool(run, text, tool = 'tool') {
  run.log.unshift({ text, kind: tool });
  trimLog(run);
}
