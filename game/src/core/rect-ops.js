// A rect's centre, and a rect grown by a pad on every side.

/** The centre of a rect. */
export function center(rect) {
  return { x: rect.x + rect.w / 2, y: rect.y + rect.h / 2 };
}

/** A rect grown by pad on every side. */
export function grow(rect, pad) {
  return { x: rect.x - pad, y: rect.y - pad, w: rect.w + pad * 2, h: rect.h + pad * 2 };
}
