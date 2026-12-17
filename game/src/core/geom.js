// Small geometry helpers shared by scenes, kinds and the hit test. The pieces
// live in clamp.js, lerp.js, in-rect.js, rect-ops.js and rect-overlap.js; this
// file re-exports them under one name.
export { clamp } from './clamp.js';
export { lerp } from './lerp.js';
export { inRect } from './in-rect.js';
export { center, grow } from './rect-ops.js';
export { rectsOverlap, centerDistance, overlapArea } from './rect-overlap.js';
