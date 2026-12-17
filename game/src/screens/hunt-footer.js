// The hunt's footer band: the dark strip from y=520 with its gold rule, and
// every row inside it: the medallions, the giant differences-left counter, the
// streak, the scale block, the GLAZE LOG, the twist note, the tool pills and
// the BANK/CARRY cards.
import { drawStreak } from '../ui/streak.js';
import { drawTools } from '../ui/tools-bar.js';
import { drawBankCarry } from '../ui/bank-carry.js';
import { drawLog } from '../ui/log-panel.js';
import { drawMedallions, MEDALLIONS } from '../ui/medallions.js';
import { drawDifferencesLeft } from '../ui/differences-left.js';
import { drawScaleBlock } from '../ui/scale-block.js';
import { drawTwistNote } from '../ui/twist-note.js';
import { FOOT, FRAME } from './frame-geometry.js';
import { remaining, streakMultiplier, WRONG_TAP_COST, blindMissLoss } from '../state/run.js';
import { bankNow, carryPot, blindTapEv, carryGain } from '../state/scoring.js';
import { setOf } from '../records/sets.js';

/** Draw the footer band across w. */
export function drawHuntFooter(ctx, w, run, plateIndex) {
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(0, FOOT.y, w, FRAME.h - FOOT.y);
  ctx.fillStyle = 'rgba(217,164,65,0.25)';
  ctx.fillRect(0, FOOT.y, w, 1);
  drawMedallions(ctx, FRAME.margin, FOOT.medallions, 5, run.found.size, MEDALLIONS);
  drawDifferencesLeft(ctx, FRAME.margin, FOOT.hero, remaining(run), run.rivalRemoved.size, run.plate.spots.length, FOOT.heroLabel);
  drawStreak(ctx, 270, FOOT.streak, 22, run.streak, streakMultiplier(run.streak));
  drawScaleBlock(ctx, 318, FOOT.scale, 200);
  drawLog(ctx, 528, FOOT.log, 453, FOOT.logH, run.log, 4);
  drawTwistNote(ctx, 528, FOOT.twist, 453, run.elapsed, setOf(plateIndex).name);
  drawTools(ctx, FRAME.margin, FOOT.tools, 470, run.hints, run.lampCharges, run.loupe, blindTapEv(run));
  drawBankCarry(ctx, FRAME.margin, FOOT.cards, 470, FOOT.cardH, bankNow(run), carryPot(run), WRONG_TAP_COST, blindMissLoss(run), Math.max(0, carryGain(run)));
}
