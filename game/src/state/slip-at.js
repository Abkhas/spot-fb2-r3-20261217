// Which slip a point lands on: the first spot not yet found and not taken by
// the rival whose rect holds (x, y), or -1. The one hit test both the tap and
// the screenshot tool use, so they can never disagree.

/** The slip index under a point, or -1. */
export function slipAt(run, x, y) {
  return run.plate.spots.findIndex((spot, i) => {
    if (run.found.has(i) || run.rivalRemoved.has(i)) return false;
    const r = spot.rect;
    return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  });
}
