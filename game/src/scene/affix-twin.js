// The twin affix: the slip twice, close together, each a narrow copy.

/** Paint one slip's kind inside inner as two narrow copies. */
export function paintTwin(target, spot, stream, inner) {
  const w2 = inner.w * 0.42;
  spot.kind.paint(target, { x: inner.x, y: inner.y, w: w2, h: inner.h }, stream);
  spot.kind.paint(target, { x: inner.x + inner.w - w2, y: inner.y, w: w2, h: inner.h }, stream);
}
