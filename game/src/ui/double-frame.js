// A gold double frame inside a rect: outer line 2px, inner line 1px, 4px apart.
// The framing of both panels and of the cover's title card.

/** A gold double frame inside a rect. */
export function doubleFrame(ctx, x, y, w, h, outer, inner, gap = 4) {
  ctx.strokeStyle = outer;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.strokeStyle = inner;
  ctx.lineWidth = 1;
  ctx.strokeRect(x + gap, y + gap, w - gap * 2, h - gap * 2);
}
