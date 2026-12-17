// A gold rule with a bead at each end: the divider the screens put under a
// title or across a band.

/** A gold rule with a bead at each end, centred at y. */
export function goldRule(ctx, x, y, w, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(x, y - 0.75, w, 1.5);
  ctx.beginPath();
  ctx.arc(x, y, 2, 0, Math.PI * 2);
  ctx.arc(x + w, y, 2, 0, Math.PI * 2);
  ctx.fill();
}
