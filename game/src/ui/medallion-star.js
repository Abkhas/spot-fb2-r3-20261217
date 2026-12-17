// The four-point fired star inside a won medallion.

/** Draw a four-point star centred at (cx, cy), radius r. */
export function drawMedallionStar(ctx, cx, cy, r) {
  ctx.beginPath();
  ctx.moveTo(cx, cy - r * 0.5);
  ctx.lineTo(cx + r * 0.18, cy - r * 0.18);
  ctx.lineTo(cx + r * 0.5, cy);
  ctx.lineTo(cx + r * 0.18, cy + r * 0.18);
  ctx.lineTo(cx, cy + r * 0.5);
  ctx.lineTo(cx - r * 0.18, cy + r * 0.18);
  ctx.lineTo(cx - r * 0.5, cy);
  ctx.lineTo(cx - r * 0.18, cy - r * 0.18);
  ctx.closePath();
  ctx.fill();
}
