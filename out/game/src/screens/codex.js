// The codex screen: every named difference kind, family by family, with its
// count. It lists ALL kinds, so a player can learn the vocabulary of the plates.
import { THEME, titleFont, bodyFont, FONTS } from '../ui/theme.js';
import { KINDS_BY_FAMILY, ALL_KINDS } from '../kinds/catalog.js';

/** How many kinds one column holds. */
const PER_COLUMN = 9;

/** Draw the codex; returns nothing, it has no hit targets. */
export function drawCodex(ctx, w, h) {
  ctx.fillStyle = THEME.paper;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(138,95,29,0.08)';
  for (let y = 0; y < h; y += 6) ctx.fillRect(0, y, w, 1);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = titleFont(20);
  ctx.fillStyle = THEME.ink;
  ctx.fillText('The Keeper\'s Codex', 36, 34);
  ctx.font = bodyFont(10);
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText(`${ALL_KINDS.length} named differences · every kind the plates hold`, 36, 54);
  const families = Object.entries(KINDS_BY_FAMILY);
  const colW = (w - 72) / 6;
  const ROW = 18;
  families.forEach(([family, kinds], f) => {
    const x = 36 + f * colW;
    ctx.font = titleFont(13);
    ctx.fillStyle = THEME.goldDeep;
    ctx.fillText(family.toUpperCase(), x, 80);
    ctx.fillStyle = THEME.gold;
    ctx.fillRect(x, 88, colW - 14, 1);
    const columns = Math.ceil(kinds.length / PER_COLUMN);
    const top = 102;
    const usable = h - top - 46;
    const spacing = Math.min(ROW, usable / Math.max(1, columns * PER_COLUMN));
    kinds.forEach((kind, i) => {
      const col = Math.floor(i / PER_COLUMN);
      const row = i % PER_COLUMN;
      const ky = top + row * spacing + col * (PER_COLUMN * spacing + 6);
      ctx.font = bodyFont(11);
      ctx.fillStyle = THEME.ink;
      ctx.fillText(`${i + 1}. ${kind.label}`, x, ky, colW - 16);
    });
    ctx.font = bodyFont(10, 'bold');
    ctx.fillStyle = THEME.inkSoft;
    ctx.fillText(`${kinds.length} kinds`, x, h - 20);
  });
  ctx.font = bodyFont(9);
  ctx.fillStyle = THEME.inkSoft;
  ctx.textAlign = 'right';
  ctx.fillText('[Esc] back to the hunt', w - 36, h - 24);
}
