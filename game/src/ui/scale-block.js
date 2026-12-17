// The scale block: the archive's big numbers in one small column, 14px at the
// smallest, so a player can see the size of the thing they are hunting in.
import { bodyFont, numberFont, THEME } from './theme.js';
import { PLATES, DIFFERENCES } from '../records/scale.js';
import { ALL_KINDS } from '../kinds/catalog.js';
import { TIERS } from '../records/tiers.js';

/** Draw the block at (x, y), one fact per line, w wide. */
export function drawScaleBlock(ctx, x, y, w) {
  const facts = [
    [`${PLATES.toLocaleString('en-US')} PLATES`, 'in the kiln wall'],
    [`${DIFFERENCES.toLocaleString('en-US')} DIFFERENCES`, 'proven by the audit'],
    [`${ALL_KINDS.length} KINDS`, `${TIERS.length} named tiers`],
  ];
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  facts.forEach(([big, small], i) => {
    const ly = y + i * 24;
    ctx.font = numberFont(14);
    ctx.fillStyle = i === 0 ? THEME.goldBright : THEME.paper;
    ctx.fillText(big, x, ly);
    ctx.font = bodyFont(9);
    ctx.fillStyle = THEME.inkSoft;
    ctx.fillText(small, x, ly + 11);
  });
}
