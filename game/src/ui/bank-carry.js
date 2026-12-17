// The priced decision bar: BANK and CARRY as two buttons, each with its exact
// number, plus the exact loss on a miss. The numbers come from the run, so the
// bar always shows what the code will do.
import { bodyFont, numberFont, THEME } from './theme.js';
import { roundRect } from './shapes.js';

/** Draw the decision bar across w at (x, y). */
export function drawBankCarry(ctx, x, y, w, bankValue, carryValue, loss, streak) {
  const h = 34;
  const half = (w - 10) / 2;
  // BANK
  roundRect(ctx, x, y, half, h, 4);
  ctx.fillStyle = 'rgba(47,85,80,0.85)';
  ctx.fill();
  ctx.strokeStyle = THEME.glaze;
  ctx.lineWidth = 1;
  ctx.stroke();
  // CARRY
  roundRect(ctx, x + half + 10, y, half, h, 4);
  ctx.fillStyle = 'rgba(138,95,29,0.85)';
  ctx.fill();
  ctx.strokeStyle = THEME.gold;
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = bodyFont(10, 'bold');
  ctx.fillStyle = THEME.paper;
  ctx.fillText('[B] BANK', x + 10, y + 12);
  ctx.font = numberFont(14);
  ctx.fillStyle = THEME.goldBright;
  ctx.fillText(String(bankValue), x + 10, y + 26);
  ctx.font = bodyFont(8);
  ctx.fillStyle = THEME.inkSoft;
  ctx.textAlign = 'right';
  ctx.fillText('save the pot', x + half - 8, y + 12);

  ctx.textAlign = 'left';
  ctx.font = bodyFont(10, 'bold');
  ctx.fillStyle = THEME.paper;
  ctx.fillText('[C] CARRY', x + half + 20, y + 12);
  ctx.font = numberFont(14);
  ctx.fillStyle = THEME.goldBright;
  ctx.fillText(String(carryValue), x + half + 20, y + 26);
  ctx.font = bodyFont(8);
  ctx.fillStyle = THEME.inkSoft;
  ctx.textAlign = 'right';
  ctx.fillText(`x${streak.toFixed(2)}`, x + w - 8, y + 12);

  ctx.textAlign = 'left';
  ctx.font = bodyFont(9);
  ctx.fillStyle = THEME.lost;
  ctx.fillText(`a miss costs -${loss}s and breaks the streak`, x + 2, y + h + 11);
}
