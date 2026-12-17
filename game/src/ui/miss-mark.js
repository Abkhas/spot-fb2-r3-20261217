// A wrong tap's mark: a small x at the point where the tap landed, in the lost
// colour, so a player can see exactly what the miss cost and where.

/** Draw a wrong tap's x at a point in the panel. */
export function drawMissMark(ctx, px, py, colour, scale = 1) {
  const r = 8 * scale;
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(px - r, py - r);
  ctx.lineTo(px + r, py + r);
  ctx.moveTo(px + r, py - r);
  ctx.lineTo(px - r, py + r);
  ctx.stroke();
}
