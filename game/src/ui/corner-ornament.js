// A corner ornament: two short gold strokes and a bead, at (x, y) turned by
// dirX and dirY, so one function draws all four corners of a frame.

/** A corner ornament at (x, y) turned by dir. */
export function cornerOrnament(ctx, x, y, dirX, dirY, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x, y + dirY * 10);
  ctx.quadraticCurveTo(x, y, x + dirX * 10, y);
  ctx.stroke();
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x + dirX * 3, y + dirY * 3, 1.6, 0, Math.PI * 2);
  ctx.fill();
}
