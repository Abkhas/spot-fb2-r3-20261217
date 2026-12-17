// One decision card: a rounded box with its title, its exact number, and a
// short note on what it does.
import { bodyFont, numberFont, THEME } from './theme.js';
import { roundRect } from './shapes.js';

/** Draw one card at (x, y). */
export function drawCard(ctx, x, y, w, h, title, value, note, fill, edge) {
  roundRect(ctx, x, y, w, h, 4);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = edge;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = bodyFont(9, 'bold');
  ctx.fillStyle = THEME.paper;
  ctx.fillText(title, x + 8, y + 9);
  ctx.font = numberFont(14);
  ctx.fillStyle = THEME.goldBright;
  ctx.fillText(String(value), x + 8, y + 22);
  ctx.font = bodyFont(8);
  ctx.fillStyle = THEME.inkSoft;
  ctx.textAlign = 'right';
  ctx.fillText(note, x + w - 8, y + 22);
  ctx.textAlign = 'left';
}
