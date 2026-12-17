// Whether a point lies inside a rect.

/** Whether a point lies inside a rect {x, y, w, h}. */
export function inRect(px, py, rect) {
  return px >= rect.x && px <= rect.x + rect.w && py >= rect.y && py <= rect.y + rect.h;
}
