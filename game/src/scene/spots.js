// Choosing and placing a plate's differences: the pick (pick-kinds.js), the
// bands (spot-bands.js), the per-slip search (spot-find.js) and the placement
// loop (place-spots.js). This file re-exports them under the names the plate
// builder already uses.
export { pickKinds } from './pick-kinds.js';
export { placeSpots } from './place-spots.js';
export { findRect, MIN_SIZE, MAX_SIZE, TRIES } from './spot-find.js';
export { SPOT_BANDS } from './spot-bands.js';
