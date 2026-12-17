// The hunt screen: one plate, its timer, the rival pill, the counter and streak,
// the tools, the priced BANK/CARRY bar and the named log. It draws the whole
// 1024 by 640 frame and reports where the panels sit so taps land on them.
import { THEME, titleFont, bodyFont } from '../ui/theme.js';
import { drawPlatePanels, drawPanelLabels } from '../ui/panels.js';
import { drawTimer } from '../ui/timer.js';
import { drawRivalPill } from '../ui/rival-pill.js';
import { drawCounter } from '../ui/counter.js';
import { drawStreak } from '../ui/streak.js';
import { drawTools } from '../ui/tools-bar.js';
import { drawBankCarry } from '../ui/bank-carry.js';
import { drawLog } from '../ui/log-panel.js';
import { secondsLeft, progress, streakMultiplier } from '../state/run.js';
import { bankNow, carryPot, missLoss, blindTapEv } from '../state/scoring.js';
import { rivalName } from '../state/rival.js';
import { RIVAL_PERIOD, START_SECONDS } from '../state/run.js';

/** The game frame's numbers. */
export const FRAME = { w: 1024, h: 640, header: 58, footer: 120, margin: 43 };

/** Draw the hunt; returns the panel rect for hit-testing. */
export function drawHunt(ctx, run, plateName) {
  const { w } = FRAME;
  // The ground: dark workshop ink with a warm top band.
  const bg = ctx.createLinearGradient(0, 0, 0, FRAME.h);
  bg.addColorStop(0, '#241812');
  bg.addColorStop(0.6, THEME.night);
  bg.addColorStop(1, '#120c08');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, FRAME.w, FRAME.h);
  // Header rule.
  ctx.fillStyle = 'rgba(217,164,65,0.35)';
  ctx.fillRect(0, FRAME.header - 1, w, 1);

  // Title, left of the header.
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = titleFont(18);
  ctx.fillStyle = THEME.goldBright;
  ctx.fillText('THE GLAZE KEEPER', FRAME.margin, 22);
  ctx.font = bodyFont(9, 'bold');
  ctx.fillStyle = THEME.gold;
  ctx.fillText('SECOND FIRING  ·  SPOT THE DIFFERENCE', FRAME.margin, 41);
  // Timer, centre.
  drawTimer(ctx, 318, 9, 388, secondsLeft(run), START_SECONDS, plateName, rivalName(run.plateNumber), run.rivalNextIn);
  // The progress dial, right.
  const p = progress(run);
  ctx.textAlign = 'right';
  ctx.font = bodyFont(9, 'bold');
  ctx.fillStyle = THEME.paper;
  ctx.fillText(`${Math.round(p * 100)}% HUNTED`, w - FRAME.margin, 21);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(w - FRAME.margin - 140, 29, 140, 5);
  ctx.fillStyle = THEME.gold;
  ctx.fillRect(w - FRAME.margin - 140, 29, 140 * p, 5);

  // The rival banner, above the panels.
  drawRivalPill(ctx, w / 2 - 200, 62, 400, 44, rivalName(run.plateNumber), run.rivalNextIn, RIVAL_PERIOD);

  // The panels. A plate is 458 by 457; the hunt shows them at 404 by 403 so
  // the footer's three bands fit inside the 640-pixel frame.
  const px = FRAME.margin;
  const py = 110;
  const scale = 0.882;
  drawPanelLabels(ctx, px, py - 4, 404, 22);
  const panels = drawPlatePanels(ctx, run.plate, px, py, run, -1, scale);

  // The footer: three bands, each inside the 640-pixel frame.
  const fy = py + 403 + 9;
  drawCounter(ctx, FRAME.margin, fy, run.found.size, run.rivalRemoved.size, run.plate.spots.length);
  drawStreak(ctx, 300, fy + 2, run.streak, streakMultiplier(run.streak));
  drawTools(ctx, FRAME.margin, fy + 22, 470, run.lampCharges, run.loupe, blindTapEv(run));
  drawBankCarry(ctx, FRAME.margin, fy + 38, 470, bankNow(run), carryPot(run), missLoss(run), streakMultiplier(run.streak));
  drawLog(ctx, 528, fy, 452, run.log, 6);
  return { panel: { x: panels.ax, y: panels.ay, w: panels.aw, h: panels.ah, scale } };
}
