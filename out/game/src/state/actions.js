// What a tap or a key does to a run, in one place: a correct tap finds a slip,
// a wrong tap costs seconds and breaks the streak, a blind tap is priced as a
// losing bet, the tools spend their charges, and BANK or CARRY end the earning.
import { WRONG_TAP_COST, BLIND_TAP_COST, LAMP_BONUS, BANK_STEP, streakMultiplier, blindMissLoss, remaining } from './run.js';
import { logFound, logMiss, logTool } from './log.js';
import { missLoss, carryPot } from './scoring.js';
import { soundFound, soundMiss } from './audio.js';

/** The slip index under a point, or -1. */
function slipAt(run, x, y) {
  return run.plate.spots.findIndex((spot, i) => {
    if (run.found.has(i) || run.rivalRemoved.has(i)) return false;
    const r = spot.rect;
    return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  });
}

/** A tap at (x, y) in panel units, blind when no slip was known there. */
export function tap(run, x, y, known = null) {
  if (run.over) return { hit: false };
  const index = slipAt(run, x, y);
  const blind = known === null;
  if (index >= 0) {
    run.found.add(index);
    if (blind) {
      // A blind hit finds the slip and banks half a step, with no streak: the
      // guess is a flat bet, so its expected value stays below zero.
      run.bank += Math.round(BANK_STEP / 2);
      logFound(run, run.plate.spots[index], index);
    } else {
      run.streak += 1;
      run.bestStreak = Math.max(run.bestStreak, run.streak);
      run.bank += Math.round(BANK_STEP * streakMultiplier(run.streak - 1));
      logFound(run, run.plate.spots[index], index);
    }
    soundFound();
    if (remaining(run) === 0) run.over = true;
    return { hit: true, index, blind };
  }
  const loss = blind ? blindMissLoss(run) : WRONG_TAP_COST;
  run.seconds -= loss;
  run.streak = 0;
  logMiss(run, loss);
  soundMiss();
  return { hit: false, loss, blind };
}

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

/** BANK: save the pot and stop earning. */
export function bank(run) {
  if (run.over) return run.bank;
  run.over = true;
  return run.bank;
}

/** CARRY: keep hunting; returns the pot at stake. */
export function carry(run) {
  return carryPot(run);
}

/** The price line the HUD shows: both options with their exact numbers. */
export function priceLine(run) {
  return `BANK ${run.bank}   ·   CARRY ${carryPot(run)}`;
}

/** The risk line: what a miss costs now. */
export function riskLine(run) {
  return `a miss costs -${missLoss(run)}s and breaks x${streakMultiplier(run.streak).toFixed(2)}`;
}
