// One run of the hunt: which plate, which slips are found, which the rival
// took, the timer, the streak and the bank. The numbers live in
// run-constants.js, the fresh state in run-new.js and the reads in run-read.js;
// this file is the one name the rest of the game imports.
export {
  START_SECONDS, WRONG_TAP_COST, BLIND_TAP_COST, LAMP_BONUS, RIVAL_PERIOD,
  HINT_COST, HINT_START, HINT_MAX, HINT_RESTOCK_EVERY, BANK_STEP,
} from './run-constants.js';
export { createRun } from './run-new.js';
export { blindMissLoss, secondsLeft, remaining, progress } from './run-read.js';
export { streakMultiplier } from './streak-tiers.js';
