// The three shelf boards, each with its shadow, edge and worn top line. Fixed
// scenery shared by both panels; a shelf bracket kind paints its change inside
// its own difference rect, not here.
import { hsl } from '../core/colour.js';

/** Paint the shelf boards. */
export function paintShelves(ctx, shelves) {
  for (const shelf of shelves) {
    ctx.fillStyle = hsl(28, 0.3, 0.24, 0.7);
    ctx.fillRect(shelf.x, shelf.y + 36, shelf.w, 9);
    ctx.fillStyle = hsl(30, 0.32, 0.34);
    ctx.fillRect(shelf.x, shelf.y + 30, shelf.w, 7);
    ctx.fillStyle = hsl(35, 0.4, 0.52);
    ctx.fillRect(shelf.x, shelf.y + 30, shelf.w, 2);
    ctx.fillStyle = hsl(25, 0.3, 0.18, 0.6);
    ctx.fillRect(shelf.x, shelf.y + 37, shelf.w, 1.5);
  }
}
