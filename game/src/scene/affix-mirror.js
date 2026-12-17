// The mirror affix: the slip mirrored left for right inside its own rect.

/** Paint one slip's kind inside inner, mirrored. */
export function paintMirror(target, spot, stream, inner) {
  target.save();
  target.translate(inner.x * 2 + inner.w, 0);
  target.scale(-1, 1);
  spot.kind.paint(target, inner, stream);
  target.restore();
}
