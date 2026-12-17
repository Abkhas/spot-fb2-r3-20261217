// The shelves and their vessels: draw each shelf, then each row of vessels on
// it, and collect the things drawn as places a difference may sit.
import { SHELVES } from './layout.js';
import { paintShelves } from './furniture.js';
import { paintShelfRow } from './shelf-row.js';

/** Draw the shelves; returns the things drawn. */
export function composeShelves(ctx, stream) {
  const things = [];
  for (const shelf of SHELVES) {
    paintShelves(ctx, [shelf]);
    things.push(...paintShelfRow(ctx, stream, shelf));
  }
  return things;
}
