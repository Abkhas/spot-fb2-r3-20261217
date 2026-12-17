// A canvas that works in both worlds: a real canvas in the browser, and a
// stand-in under Node (the validator and the atlas records), where every
// drawing call is a no-op that keeps the chainable API and text width is
// estimated so layouts still get numbers back. The pieces live in
// null-context.js, null-canvas.js, make-canvas.js and bitmap.js; this file
// re-exports them under the names the game already imports.
export { createNullContext } from './null-context.js';
export { createNullCanvas } from './null-canvas.js';
export { hasCanvas, makeCanvas } from './make-canvas.js';
export { canvasToBitmap, diffPixels } from './bitmap.js';
