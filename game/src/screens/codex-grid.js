// The codex's one flowing grid: families in order, each kind a card numbered
// inside its family.
import { KINDS_BY_FAMILY } from '../kinds/catalog.js';
import { drawKindCard } from '../ui/kind-card.js';
import { CODEX } from './codex-geometry.js';

/** Draw every kind's card. */
export function drawCodexGrid(ctx) {
  let cell = 0;
  for (const kinds of Object.values(KINDS_BY_FAMILY)) {
    kinds.forEach((kind, i) => {
      const col = cell % CODEX.cols;
      const row = Math.floor(cell / CODEX.cols);
      drawKindCard(ctx, CODEX.x + col * (CODEX.cardW + CODEX.gapX), CODEX.y + row * (CODEX.cardH + CODEX.gapY), CODEX.cardW, CODEX.cardH, kind, i + 1);
      cell += 1;
    });
  }
}
