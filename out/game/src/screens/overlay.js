// The overlays a hunt can end on: a plate cleared, or the hourglass run out.
// They summarise the run and offer the next plate, so a session never dead-ends.
import { THEME, titleFont, bodyFont, numberFont } from '../ui/theme.js';
import { roundRect } from '../ui/shapes.js';
import { progress } from '../state/run.js';

/** Draw the end overlay; returns the button rect for "next". */
export function drawOverlay(ctx, w, h, run, plateName) {
  ctx.fillStyle = 'rgba(18,12,8,0.72)';
  ctx.fillRect(0, 0, w, h);
  const bw = 460;
  const bh = 210;
  const bx = w / 2 - bw / 2;
  const by = h / 2 - bh / 2;
  roundRect(ctx, bx, by, bw, bh, 6);
  ctx.fillStyle = 'rgba(42,28,18,0.96)';
  ctx.fill();
  ctx.strokeStyle = THEME.gold;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  const cleared = progress(run) >= 1;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = titleFont(22);
  ctx.fillStyle = cleared ? THEME.goldBright : THEME.lost;
  ctx.fillText(cleared ? 'The plate is cleared' : 'The hourglass is out', w / 2, by + 40);
  ctx.font = bodyFont(10);
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText(plateName, w / 2, by + 62);
  ctx.font = numberFont(13);
  ctx.fillStyle = THEME.paper;
  ctx.fillText(`${run.found.size} found · ${run.rivalRemoved.size} taken · best streak ${run.bestStreak}`, w / 2, by + 92);
  ctx.font = titleFont(26);
  ctx.fillStyle = THEME.gold;
  ctx.fillText(`BANK ${run.bank}`, w / 2, by + 126);
  const btn = { x: w / 2 - 90, y: by + 152, w: 180, h: 34 };
  roundRect(ctx, btn.x, btn.y, btn.w, btn.h, 4);
  ctx.fillStyle = THEME.goldDeep;
  ctx.fill();
  ctx.font = bodyFont(11, 'bold');
  ctx.fillStyle = THEME.paper;
  ctx.fillText('[Enter] next plate', w / 2, btn.y + btn.h / 2);
  return btn;
}
