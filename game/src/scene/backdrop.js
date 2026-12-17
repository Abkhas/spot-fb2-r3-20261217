// The workshop's wall and floor: warm plaster above, a dark clay floor below,
// with a soft pool of kiln light. No empty sky: the wall is filled with its
// brick course and a warm vertical gradient so the frame reads bright and dense.
// The wall is backdrop-wall.js and the floor backdrop-floor.js.
import { paintWall } from './backdrop-wall.js';
import { paintFloor } from './backdrop-floor.js';

/** Paint the wall and floor of one panel. */
export function paintBackdrop(ctx, stream) {
  paintWall(ctx, stream);
  paintFloor(ctx, stream);
}
