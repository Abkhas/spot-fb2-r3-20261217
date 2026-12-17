// THE GLAZE LOG: the last entries, each in its kind's colour, the Warden's
// takings struck through. Newest at the top so a glance reads the latest, and
// each entry is cut to fit the panel, so a long name never overflows.
import { bodyFont, THEME } from './theme.js';
import { NAMES } from '../records/theme.js';
import { drawLogEntry } from './log-entry-row.js';

/** Draw the log at (x, y), w wide and h tall. */
export function drawLog(ctx, x, y, w, h, entries, rows = 4) {
  ctx.fillStyle = 'rgba(27,19,13,0.55)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(217,164,65,0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = bodyFont(9, 'bold');
  ctx.fillStyle = THEME.gold;
  ctx.fillText(NAMES.log, x + 8, y + 9);
  const rowH = Math.min(14, (h - 20) / rows);
  entries.slice(0, rows).forEach((entry, i) => {
    drawLogEntry(ctx, x, y + 22 + i * rowH, w, entry);
  });
}
