// The cover: the first screen, and the one the brief's main screenshot shows.
// It is not a menu: it is the hunt itself, mid-hunt, with the title plate set
// over the header's left. Everything the brief asks the cover to prove (rings,
// a wrong tap, a stolen ring, the hint circle, the rival banner, the tools, the
// BANK/CARRY cards, the counter, the scale block) is drawn by the hunt frame,
// so the cover can never drift from the game it covers.
import { THEME, titleFont, bodyFont } from '../ui/theme.js';
import { drawHunt } from './hunt.js';

/** Draw the cover; returns the panel rect for hit-testing. */
export function drawCover(ctx, w, h, run, plateName, plateIndex) {
  const out = drawHunt(ctx, run, plateName, plateIndex, { title: false });
  // The title plate: a dark card over the header's left, where the hunt's
  // title would sit, with the game's name and the one line that opens it.
  ctx.fillStyle = 'rgba(18,12,8,0.9)';
  ctx.fillRect(0, 0, 318, 57);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = titleFont(17);
  ctx.fillStyle = THEME.goldBright;
  ctx.fillText('THE GLAZE KEEPER', 12, 19);
  ctx.font = bodyFont(9, 'bold');
  ctx.fillStyle = THEME.gold;
  ctx.fillText('SECOND FIRING  ·  SPOT THE DIFFERENCE', 12, 38);
  return out;
}
