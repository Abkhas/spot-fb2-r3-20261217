// The end overlay's summary: the run's counts and its banked total.
import { THEME, bodyFont, numberFont, titleFont } from '../ui/theme.js';

/** Draw the summary at (w, by). */
export function drawOverlaySummary(ctx, w, by, run) {
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = numberFont(13);
  ctx.fillStyle = THEME.paper;
  ctx.fillText(`${run.found.size} found · ${run.rivalRemoved.size} taken · best streak ${run.bestStreak}`, w / 2, by + 92);
  ctx.font = titleFont(26);
  ctx.fillStyle = THEME.gold;
  ctx.fillText(`BANK ${run.bank}`, w / 2, by + 126);
}
