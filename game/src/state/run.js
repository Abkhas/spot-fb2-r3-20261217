// One run of the hunt: which plate, which slips are found, which the rival
// took, the timer, the streak and the bank. All game numbers live here and the
// screens only read it, so the HUD, the log and the scoring can never disagree.

/** Seconds a plate starts with. */
export const START_SECONDS = 300;
/** Seconds a wrong tap costs. */
export const WRONG_TAP_COST = 5;
/** The blind-tap cost before any streak: a tap with no evidence. */
export const BLIND_TAP_COST = 8;
/** Seconds given back by a UV lamp use. */
export const LAMP_BONUS = 10;
/** Seconds the rival needs per removal. */
export const RIVAL_PERIOD = 45;
/** The bank grows by this much per found slip. */
export const BANK_STEP = 40;
/** Multiplier rise per found slip in a streak, capped. */
export const STREAK_STEP = 0.25;
export const STREAK_CAP = 3;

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
    loupe: false,
    lampeOn: false,
    rivalNextIn: RIVAL_PERIOD,
    over: false,
  };
}

/** The multiplier a streak gives, e.g. 1.5 at two found in a row. */
export function streakMultiplier(streak) {
  return Math.min(STREAK_CAP, 1 + streak * STREAK_STEP);
}

/** The exact loss if a blind tap misses now: the blind cost times the multiplier. */
export function blindMissLoss(run) {
  return Math.round(BLIND_TAP_COST * streakMultiplier(run.streak));
}

/** Seconds left, floored at zero. */
export function secondsLeft(run) {
  return Math.max(0, Math.ceil(run.seconds));
}

/** How many slips are still unfound and not taken by the rival. */
export function remaining(run) {
  return run.plate.spots.filter((spot, i) => !run.found.has(i) && !run.rivalRemoved.has(i)).length;
}

/** Found slips as a fraction of all slips, 0..1. */
export function progress(run) {
  return run.plate.spots.length ? run.found.size / run.plate.spots.length : 0;
}
