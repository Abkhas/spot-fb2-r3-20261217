// The small shapes the screens share: a rounded frame, a gold rule with its
// bead ends, a corner ornament, a pill, and a paper card.

/** A rounded rectangle path. */
export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/** A pill path. */
export function pill(ctx, x, y, w, h) {
  roundRect(ctx, x, y, w, h, Math.min(h / 2, w / 2));
}

/** A gold rule with a bead at each end, centred at y. */
export function goldRule(ctx, x, y, w, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(x, y - 0.75, w, 1.5);
  ctx.beginPath();
  ctx.arc(x, y, 2, 0, Math.PI * 2);
  ctx.arc(x + w, y, 2, 0, Math.PI * 2);
  ctx.fill();
}

/** A corner ornament: two short gold strokes and a bead, at (x, y) turned by dir. */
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

/** A paper card with a thin ink border. */
export function paperCard(ctx, x, y, w, h, fill, border) {
  roundRect(ctx, x, y, w, h, 3);
  ctx.fillStyle = fill;
  ctx.fill();
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

/** A gold double frame inside a rect: outer line 2px, inner line 1px, 4px apart. */
export function doubleFrame(ctx, x, y, w, h, outer, inner, gap = 4) {
  ctx.strokeStyle = outer;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.strokeStyle = inner;
  ctx.lineWidth = 1;
  ctx.strokeRect(x + gap, y + gap, w - gap * 2, h - gap * 2);
}
