// The big fixed things of the workshop, gathered for the composer: the kiln
// bodies, the shelf boards, the potter's wheel and the ceiling beam. Each
// painter lives in its own file; this one only re-exports them, so callers
// keep one import for the furniture.
export { paintKilns } from './kiln-body.js';
export { paintShelves } from './shelf-boards.js';
export { paintWheel } from './potter-wheel.js';
export { paintCeiling } from './ceiling-beam.js';
