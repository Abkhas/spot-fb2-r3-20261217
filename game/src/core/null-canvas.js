// A canvas-like object for Node: {width, height, getContext} whose context is
// the null context, so the same drawing code runs where nothing draws.
import { createNullContext } from './null-context.js';

/** A canvas-like object {width, height, getContext} with a null context. */
export function createNullCanvas(width = 458, height = 457) {
  const context = createNullContext();
  return { width, height, getContext: () => context };
}
