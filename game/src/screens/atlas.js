// The atlas screen: the whole archive as a grid, one cell per plate, ALL plates
// in number order. The hunt's current plate is marked in gold, the rest in ink
// on paper, each row is labelled with its firing, and the right column carries
// the key and the archive's counts.
import { THEME, titleFont, bodyFont } from '../ui/theme.js';
import { PLATE_RECORDS } from '../records/plate-catalogue.js';
import { PLATES_PER_FIRING, FIRINGS, plateName, PLATES, DIFFERENCES, DIFFS_PER_PLATE } from '../records/scale.js';
import { ALL_KINDS } from '../kinds/catalog.js';

/** The grid's geometry: 24 plates a row, 108 rows, cells 13px with 3px gaps. */
export const ATLAS = { cols: PLATES_PER_FIRING, rows: FIRINGS, cell: 9, gap: 2, top: 70 };

/** The rect of a plate's cell in the atlas, given the grid origin. */
export function cellRect(index, x, y) {
  const col = index % ATLAS.cols;
  const row = Math.floor(index / ATLAS.cols);
  return { x: x + col * (ATLAS.cell + ATLAS.gap), y: y + row * (ATLAS.cell + ATLAS.gap), w: ATLAS.cell, h: ATLAS.cell };
}

/** The plate index under a point, or -1. */
export function plateAt(px, py, x, y) {
  const col = Math.floor((px - x) / (ATLAS.cell + ATLAS.gap));
  const row = Math.floor((py - y) / (ATLAS.cell + ATLAS.gap));
  if (col < 0 || col >= ATLAS.cols || row < 0 || row >= ATLAS.rows) return -1;
  if ((px - x) % (ATLAS.cell + ATLAS.gap) > ATLAS.cell) return -1;
  if ((py - y) % (ATLAS.cell + ATLAS.gap) > ATLAS.cell) return -1;
  return row * ATLAS.cols + col;
}

/** Draw the atlas over a paper ground. */
export function drawAtlas(ctx, w, h, currentIndex) {
  ctx.fillStyle = THEME.paper;
  ctx.fillRect(0, 0, w, h);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = titleFont(20);
  ctx.fillStyle = THEME.ink;
  ctx.fillText('The Atlas of Firings', 36, 34);
  ctx.font = bodyFont(10);
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText(`${PLATES.toLocaleString('en-US')} plates · ${FIRINGS} firings · ${PLATES_PER_FIRING} to a row · every plate in the archive`, 36, 54);

  const gx = 120;
  const gy = ATLAS.top;
  PLATE_RECORDS.forEach((record) => {
    const r = cellRect(record.index, gx, gy);
    const current = record.index === currentIndex;
    ctx.fillStyle = current ? THEME.gold : `rgba(42,28,18,${0.4 + (record.index % 5) * 0.05})`;
    ctx.fillRect(r.x, r.y, r.w, r.h);
    if (current) {
      ctx.strokeStyle = THEME.ink;
      ctx.lineWidth = 1;
      ctx.strokeRect(r.x - 2, r.y - 2, r.w + 4, r.h + 4);
    }
  });
  ctx.font = bodyFont(8);
  ctx.fillStyle = THEME.inkSoft;
  for (let row = 0; row < ATLAS.rows; row += 12) {
    ctx.fillText(plateName(row * ATLAS.cols).split(' · ')[0], 36, gy + row * (ATLAS.cell + ATLAS.gap) + 6);
  }

  // The right column: the key and the archive's counts.
  const kx = gx + ATLAS.cols * (ATLAS.cell + ATLAS.gap) + 28;
  ctx.font = titleFont(13);
  ctx.fillStyle = THEME.goldDeep;
  ctx.fillText('THE KEY', kx, gy + 8);
  ctx.fillStyle = THEME.gold;
  ctx.fillRect(kx, gy + 20, 10, 10);
  ctx.font = bodyFont(9);
  ctx.fillStyle = THEME.ink;
  ctx.fillText('this plate', kx + 18, gy + 26);
  ctx.fillStyle = 'rgba(42,28,18,0.45)';
  ctx.fillRect(kx, gy + 38, 10, 10);
  ctx.fillStyle = THEME.ink;
  ctx.fillText('in the archive', kx + 18, gy + 44);
  const facts = [
    [`${PLATES.toLocaleString('en-US')}`, 'plates'],
    [`${DIFFERENCES.toLocaleString('en-US')}`, 'proven differences'],
    [`${DIFFS_PER_PLATE}`, 'slips on every plate'],
    [`${ALL_KINDS.length}`, 'named kinds'],
  ];
  facts.forEach(([big, small], i) => {
    ctx.font = titleFont(16);
    ctx.fillStyle = THEME.goldDeep;
    ctx.fillText(big, kx, gy + 84 + i * 34);
    ctx.font = bodyFont(8);
    ctx.fillStyle = THEME.inkSoft;
    ctx.fillText(small, kx, gy + 97 + i * 34);
  });
  ctx.font = bodyFont(9);
  ctx.fillStyle = THEME.inkSoft;
  ctx.textAlign = 'right';
  ctx.fillText('[Esc] back to the hunt', w - 36, h - 24);
}
