// The tools: the UV lamp and the loupe. The lamp spends a charge, lights the
// panel and gives time back; the loupe toggles the 2.2x magnifier.
import { LAMP_BONUS } from './run.js';
import { logTool } from './log.js';

/** Use the UV lamp: it lights the panel and gives time back. */
export function useLamp(run) {
  if (run.lampCharges <= 0) return false;
  run.lampCharges -= 1;
  run.lampeOn = true;
  run.seconds += LAMP_BONUS;
  logTool(run, `UV lamp  +${LAMP_BONUS}s`);
  return true;
}

/** Toggle the loupe. */
export function toggleLoupe(run) {
  run.loupe = !run.loupe;
  return run.loupe;
}
