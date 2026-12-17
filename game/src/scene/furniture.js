// The big fixed things of the workshop: the kiln bodies, the shelf boards and
// the potter's wheel. They are drawn the same on both panels, so a difference
// never hides in them by accident; kinds that mention them (a kiln mouth's
// arch, a shelf's bracket) paint their change inside the difference rect.
import { SHELVES, WHEEL } from './layout.js';
import { hsl } from '../core/colour.js';

/** Paint the kiln bodies, left and right. */
export function paintKilns(ctx, kilns, stream) {
  for (const kiln of kilns) {
    const body = ctx.createLinearGradient(kiln.x, 0, kiln.x + kiln.w, 0);
    body.addColorStop(0, hsl(20, 0.36, 0.34));
    body.addColorStop(0.5, hsl(22, 0.38, 0.42));
    body.addColorStop(1, hsl(18, 0.34, 0.28));
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.moveTo(kiln.x, 372);
    ctx.lineTo(kiln.x, 196);
    ctx.quadraticCurveTo(kiln.x + kiln.w / 2, 150, kiln.x + kiln.w, 196);
    ctx.lineTo(kiln.x + kiln.w, 372);
    ctx.closePath();
    ctx.fill();
    // Brick courses on the kiln face.
    ctx.strokeStyle = hsl(15, 0.3, 0.22, 0.45);
    ctx.lineWidth = 0.7;
    for (let y = 200; y < 372; y += 9) {
      ctx.beginPath();
      ctx.moveTo(kiln.x + 2, y);
      for (let x = kiln.x + 2; x < kiln.x + kiln.w - 2; x += 18) {
        ctx.lineTo(x, y + stream.range(-0.8, 0.8));
      }
      ctx.stroke();
    }
    // The chimney above.
    ctx.fillStyle = hsl(18, 0.3, 0.26);
    ctx.fillRect(kiln.x + kiln.w * 0.38, 158, kiln.w * 0.24, 16);
  }
}

/** Paint the three shelf boards, each with its shadow and edge. */
export function paintShelves(ctx, shelves) {
  for (const shelf of shelves) {
    ctx.fillStyle = hsl(28, 0.3, 0.24, 0.7);
    ctx.fillRect(shelf.x, shelf.y + 36, shelf.w, 9);
    ctx.fillStyle = hsl(30, 0.32, 0.34);
    ctx.fillRect(shelf.x, shelf.y + 30, shelf.w, 7);
    ctx.fillStyle = hsl(35, 0.4, 0.52);
    ctx.fillRect(shelf.x, shelf.y + 30, shelf.w, 2);
    ctx.fillStyle = hsl(25, 0.3, 0.18, 0.6);
    ctx.fillRect(shelf.x, shelf.y + 37, shelf.w, 1.5);
  }
}

/** Paint the potter's wheel at the foot: a wheel head and its base. */
export function paintWheel(ctx) {
  ctx.fillStyle = hsl(22, 0.25, 0.22);
  ctx.beginPath();
  ctx.ellipse(WHEEL.x + WHEEL.w / 2, WHEEL.y + 10, WHEEL.w / 2, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hsl(28, 0.28, 0.32);
  ctx.beginPath();
  ctx.ellipse(WHEEL.x + WHEEL.w / 2, WHEEL.y + 6, WHEEL.w / 2 - 4, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hsl(30, 0.3, 0.44);
  ctx.fillRect(WHEEL.x + WHEEL.w / 2 - 8, WHEEL.y + 10, 16, 22);
  ctx.fillStyle = hsl(25, 0.3, 0.2);
  ctx.fillRect(WHEEL.x + WHEEL.w / 2 - 20, WHEEL.y + 30, 40, 5);
}

/** Paint the roof beam and the hanging lamp that frame the top. */
export function paintCeiling(ctx) {
  ctx.fillStyle = hsl(22, 0.32, 0.24);
  ctx.fillRect(0, 96, 458, 7);
  ctx.fillStyle = hsl(30, 0.3, 0.38);
  ctx.fillRect(0, 103, 458, 2);
  ctx.fillStyle = hsl(25, 0.3, 0.3);
  ctx.fillRect(224, 105, 3, 18);
  ctx.fillStyle = hsl(42, 0.5, 0.6);
  ctx.beginPath();
  ctx.moveTo(210, 123);
  ctx.lineTo(241, 123);
  ctx.lineTo(234, 138);
  ctx.lineTo(217, 138);
  ctx.closePath();
  ctx.fill();
}
