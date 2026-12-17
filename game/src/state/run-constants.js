// Every number the run obeys: the timer, the costs, the rival's clock, the
// hints, the bank step. One table, so the HUD, the log and the scoring read the
// same values and can never disagree.

/** Seconds a plate starts with. */
export const START_SECONDS = 300;
/** Seconds a wrong tap costs. */
export const WRONG_TAP_COST = 5;
/** The blind-tap cost before any streak: a tap with no evidence. */
export const BLIND_TAP_COST = 8;
/** Seconds given back by a UV lamp use. */
export const LAMP_BONUS = 10;
/** Seconds the rival needs per removal: the brief's 16-second steal clock. */
export const RIVAL_PERIOD = 16;
/** The hint's price in seconds, printed on its pill. */
export const HINT_COST = 10;
/** Hints a run starts with, and the most it can hold. */
export const HINT_START = 3;
export const HINT_MAX = 5;
/** A hint restocks on every third find. */
export const HINT_RESTOCK_EVERY = 3;
/** The bank grows by this much per found slip. */
export const BANK_STEP = 40;
