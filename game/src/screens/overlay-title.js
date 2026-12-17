// The end overlay's title: whether the plate was cleared or the hourglass ran
// out, in the winning gold or the losing red, with the plate's name under it.
import { THEME, titleFont, bodyFont } from '../ui/theme.js';

/** Draw the title at (w, by). */
export function drawOverlayTitle(ctx, w, by, cleared, plateName) {
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = titleFont(22);
  ctx.fillStyle = cleared ? THEME.goldBright : THEME.lost;
  ctx.fillText(cleared ? 'The plate is cleared' : 'The hourglass is out', w / 2, by + 40);
  ctx.font = bodyFont(10);
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText(plateName, w / 2, by + 62);
}
