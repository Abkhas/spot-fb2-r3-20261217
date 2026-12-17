// The priced decision: BANK saves what the bank holds and ends the run's
// earning; CARRY stakes it on finishing the plate. The numbers shown are the
// exact numbers the code applies, so the decision is never a surprise. The
// pieces are scoring-pot.js, scoring-bank.js, scoring-risk.js and blind-tap.js.
export { carryPot } from './scoring-pot.js';
export { bankNow, carryGain } from './scoring-bank.js';
export { carryRisk, missLoss } from './scoring-risk.js';
export { blindTapEv, blindTapWorthIt } from './blind-tap.js';
