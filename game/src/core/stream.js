// The random helpers a scene uses, bound to one seeded stream: a range, an
// int, a pick, a chance and a rough gauss. Every scene draws through these, so
// a plate seed always paints the same workshop. The helpers are stream-helpers.js.
import { createRandom } from './mulberry32.js';
import { streamHelpers } from './stream-helpers.js';

/** The random helpers a scene uses, bound to one seeded stream. */
export function createStream(seed) {
  return streamHelpers(createRandom(seed));
}
