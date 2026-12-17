// The two lines the HUD prints under the cards: both options with their exact
// numbers, and what a miss costs right now. Read from the same rules the
// actions use, so the printed price is always the real one.
import { streakMultiplier } from './run.js';
import { missLoss, carryPot } from './scoring.js';

/** The price line: both options with their exact numbers. */
export function priceLine(run) {
  return `BANK ${run.bank}   ·   CARRY ${carryPot(run)}`;
}

/** The risk line: what a miss costs now. */
export function riskLine(run) {
  return `a miss costs -${missLoss(run)}s and breaks x${streakMultiplier(run.streak).toFixed(2)}`;
}
