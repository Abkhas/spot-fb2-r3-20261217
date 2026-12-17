// The named log: the last entries, each in its kind's colour, the rival's
// takings struck through. Newest at the top so a glance reads the latest, and
// each entry is cut to fit the panel, so a long name never overflows.
import { bodyFont, THEME } from './theme.js';

/** Cut text with an ellipsis until it fits maxW at the current font. */
function fitText(ctx, text, maxW) {
  if (ctx.measureText(text).width <= maxW) return text;
  let cut = text;
  while (cut.length > 1 && ctx.measureText(`${cut}…`).width > maxW) cut = cut.slice(0, -1);
  return `${cut}…`;
}

/** Draw the log entries at (x, y), one per row. */
export function drawLog(ctx, x, y, w, entries, rows = 6) {
  const h = 16 + rows * 14;
  ctx.fillStyle = 'rgba(27,19,13,0.55)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(217,164,65,0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = bodyFont(10, 'bold');
  ctx.fillStyle = THEME.gold;
  ctx.fillText('THE KEEPER\'S LOG', x + 8, y + 9);
  entries.slice(0, rows).forEach((entry, i) => {
    const ey = y + 26 + i * 14;
    ctx.font = bodyFont(11);
    const colour = entry.kind === 'miss' ? THEME.lost : entry.kind === 'rival' ? THEME.ember : entry.kind === 'tool' ? THEME.glaze : THEME.paper;
    const text = fitText(ctx, entry.text, w - 16);
    ctx.fillStyle = colour;
    ctx.fillText(text, x + 8, ey);
    if (entry.struck) {
      const tw = ctx.measureText(text).width;
      ctx.strokeStyle = colour;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 7, ey + 0.5);
      ctx.lineTo(x + 8 + tw, ey + 0.5);
      ctx.stroke();
    }
  });
}
