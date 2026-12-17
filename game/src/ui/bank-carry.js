// The priced decision: BANK and CARRY as two cards, each with its exact number
// and what it does, and the exact losses under them: a wrong tap costs its
// seconds, a blind miss its own. The numbers come from the run and its rules,
// so the cards always show what the code will do. The card is bank-card.js and
// the loss line loss-line.js.
import { drawCard } from './bank-card.js';
import { drawLossLine } from './loss-line.js';
import { THEME } from './theme.js';

/** Draw the decision cards across w at (x, y), then the loss line. */
export function drawBankCarry(ctx, x, y, w, h, bankValue, carryValue, wrongLoss, blindLoss, gain) {
  const gap = 8;
  const cw = (w - gap) / 2;
  drawCard(ctx, x, y, cw, h, '[B] BANK  keep it', bankValue, 'safe', 'rgba(47,85,80,0.85)', THEME.glaze);
  drawCard(ctx, x + cw + gap, y, cw, h, '[C] CARRY  stake it', carryValue, `+${gain} to clear`, 'rgba(138,95,29,0.85)', THEME.gold);
  drawLossLine(ctx, x, y + h + 8, wrongLoss, blindLoss);
}
