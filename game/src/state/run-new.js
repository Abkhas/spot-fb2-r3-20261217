// A fresh run on one plate: every field the hunt reads, at its starting value.
import { START_SECONDS, HINT_START, RIVAL_PERIOD } from './run-constants.js';

/** A fresh run on one plate. */
export function createRun(plate, plateNumber) {
  return {
    plate,
    plateNumber,
    found: new Set(),
    rivalRemoved: new Set(),
    log: [],
    seconds: START_SECONDS,
    elapsed: 0,
    streak: 0,
    bestStreak: 0,
    bank: 0,
    lampCharges: 2,
    hints: HINT_START,
    hintAt: -1,
    loupe: false,
    lampeOn: false,
    rivalNextIn: RIVAL_PERIOD,
    takenPot: 0,
    missedAt: null,
    over: false,
  };
}
