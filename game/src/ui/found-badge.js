// A found slip's numbered badge: a filled disc at the ring's shoulder with the
// order it was found in.

/** Draw the badge at (bx, by) in colour, at scale. */
export function drawBadge(ctx, bx, by, number, colour, scale = 1) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(bx, by, 9 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2a1c12';
  ctx.font = `bold ${Math.round(11 * scale)}px Consolas, monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(number), bx, by + 0.5);
}
