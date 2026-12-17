// THE KILN WALL's key column, the archive's facts: differences, slips per
// plate, named kinds, named tiers and the best streak, each a number and a line.
import { THEME, titleFont, bodyFont } from '../ui/theme.js';
import { DIFFERENCES, DIFFS_PER_PLATE } from '../records/scale.js';
import { ALL_KINDS } from '../kinds/catalog.js';
import { TIERS } from '../records/tiers.js';

/** Draw the archive's facts from y down. */
export function drawKeyFacts(ctx, kx, bestStreak) {
  const facts = [
    [`${DIFFERENCES.toLocaleString('en-US')}`, 'proven differences'],
    [`${DIFFS_PER_PLATE}`, 'slips on every plate, on average'],
    [`${ALL_KINDS.length}`, 'named kinds'],
    [`${TIERS.length}`, 'named difficulty tiers'],
    [`x${bestStreak > 0 ? bestStreak : 1}`, 'best streak'],
  ];
  facts.forEach(([big, small], i) => {
    ctx.font = titleFont(16);
    ctx.fillStyle = THEME.goldDeep;
    ctx.fillText(big, kx, 266 + i * 32);
    ctx.font = bodyFont(8);
    ctx.fillStyle = THEME.inkSoft;
    ctx.fillText(small, kx, 278 + i * 32);
  });
}
