// One log entry: its text in its kind's colour, struck through when the Warden
// took the slip it names.
import { bodyFont } from './theme.js';
import { entryColour } from './log-entry-colour.js';
import { fitText } from './fit-text.js';

/** Draw one entry at (x, y), cut to w. */
export function drawLogEntry(ctx, x, y, w, entry) {
  ctx.font = bodyFont(10);
  const colour = entryColour(entry.kind);
  const text = fitText(ctx, entry.text, w - 16);
  ctx.fillStyle = colour;
  ctx.fillText(text, x + 8, y);
  if (entry.struck) {
    const tw = ctx.measureText(text).width;
    ctx.strokeStyle = colour;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + 7, y + 0.5);
    ctx.lineTo(x + 8 + tw, y + 0.5);
    ctx.stroke();
  }
}
