// The half affix: half the slip, at the right edge, so the same kind is harder
// to see.

/** Paint one slip's kind inside inner, clipped to its right half. */
export function paintHalf(target, spot, stream, inner) {
  const half = { x: inner.x + inner.w / 2, y: inner.y, w: inner.w / 2, h: inner.h };
  target.save();
  target.beginPath();
  target.rect(half.x, half.y, half.w, half.h);
  target.clip();
  target.translate(half.x - inner.x, 0);
  spot.kind.paint(target, inner, stream);
  target.restore();
}
