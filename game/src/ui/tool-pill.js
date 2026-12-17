// One tool pill: its key, its name and a short status, lit when the tool can be
// used and dim when it cannot.
import { bodyFont, THEME } from './theme.js';

/** Draw one pill at (x, y), w by h. */
export function toolPill(ctx, x, y, w, h, key, name, extra, on) {
  ctx.fillStyle = on ? 'rgba(217,164,65,0.28)' : 'rgba(27,19,13,0.5)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = on ? THEME.gold : 'rgba(217,164,65,0.4)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = bodyFont(9, 'bold');
  ctx.fillStyle = THEME.goldBright;
  ctx.fillText(`[${key}]`, x + 6, y + h / 2);
  ctx.font = bodyFont(9);
  ctx.fillStyle = THEME.paper;
  ctx.fillText(name, x + 25, y + h / 2);
  ctx.textAlign = 'right';
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText(extra, x + w - 6, y + h / 2);
  ctx.textAlign = 'left';
}
