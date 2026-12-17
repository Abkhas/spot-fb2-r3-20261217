// The named log: every found slip is a named entry, every miss a cost, and
// when the rival takes a slip the entry is struck through. The log keeps the
// last few entries, newest first, so the HUD can show them without measuring.

/** The most entries the log keeps. */
export const LOG_KEEP = 7;

/** Add a found entry, e.g. "ash rings 3 -> 2". */
export function logFound(run, spot, index) {
  const before = run.plate.spots.length - run.found.size;
  run.log.unshift({ text: `${spot.kind.label} ${before} -> ${before - 1}`, kind: 'found', index });
  trim(run);
}

/** Add a miss entry with its exact cost. */
export function logMiss(run, loss) {
  run.log.unshift({ text: `missed slip  -${loss}s`, kind: 'miss' });
  trim(run);
}

/** Strike the entry of a slip the rival took. */
export function logRival(run, spot, index) {
  run.log.unshift({ text: `${spot.kind.label} taken by rival`, kind: 'rival', index, struck: true });
  trim(run);
}

/** Add a tool entry, e.g. "UV lamp  -10s". */
export function logTool(run, text) {
  run.log.unshift({ text, kind: 'tool' });
  trim(run);
}

function trim(run) {
  if (run.log.length > LOG_KEEP) run.log.length = LOG_KEEP;
}
