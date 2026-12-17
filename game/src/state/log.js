// The named log: every found slip is a named entry, every miss a cost, and
// when the rival takes a slip the entry is struck through. The log keeps the
// last few entries, newest first, so the HUD can show them without measuring.
// Each entry kind has its own file; this one re-exports them.
export { LOG_KEEP, trimLog } from './log-trim.js';
export { logFound } from './log-found.js';
export { logMiss } from './log-miss.js';
export { logRival } from './log-rival.js';
export { logTool } from './log-tool.js';
