// A correct tap: mark the slip found, pay it, log it, restock the hint, sound
// it, and end the run when the last slip is gone. A blind hit pays half a step
// with no streak, so the guess stays a losing bet.
import { BANK_STEP, streakMultiplier, remaining } from './run.js';
import { logFound } from './log.js';
import { soundFound } from './audio.js';
import { restockHint } from './hint.js';

/** Resolve a tap that landed on a slip; returns {hit: true, index, blind}. */
export function hit(run, index, blind) {
  run.found.add(index);
  if (blind) {
    run.bank += Math.round(BANK_STEP / 2);
  } else {
    run.streak += 1;
    run.bestStreak = Math.max(run.bestStreak, run.streak);
    run.bank += Math.round(BANK_STEP * streakMultiplier(run.streak - 1));
  }
  logFound(run, run.plate.spots[index], index);
  run.hintAt = -1;
  restockHint(run);
  soundFound();
  if (remaining(run) === 0) run.over = true;
  return { hit: true, index, blind };
}
