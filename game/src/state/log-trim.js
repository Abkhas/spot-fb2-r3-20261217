// Keep the log to its last few entries, so the HUD can show it without
// measuring.

/** The most entries the log keeps. */
export const LOG_KEEP = 7;

/** Drop the oldest entries past the keep. */
export function trimLog(run) {
  if (run.log.length > LOG_KEEP) run.log.length = LOG_KEEP;
}
