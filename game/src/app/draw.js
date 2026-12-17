// What is drawn: the screen showing, and on a hunt the end overlay when the
// run is over. state is the app's mutable record.
import { drawHunt } from '../screens/hunt.js';
import { drawCover } from '../screens/cover.js';
import { drawCodex } from '../screens/codex.js';
import { drawAtlas } from '../screens/atlas.js';
import { drawOverlay } from '../screens/overlay.js';
import { plateName } from '../records/scale.js';
import { bestStreak } from './best-streak.js';

/** Draw the current screen into state.ctx. */
export function drawScreen(state) {
  const { ctx, w, h } = state;
  ctx.clearRect(0, 0, w, h);
  const name = plateName(state.plateIndex);
  if (state.screen === 'codex') return drawCodex(ctx, w, h);
  if (state.screen === 'atlas') return drawAtlas(ctx, w, h, state.plateIndex, bestStreak(state.run));
  if (state.screen === 'cover') {
    state.panel = drawCover(ctx, w, h, state.run, name, state.plateIndex).panel;
    return;
  }
  state.panel = drawHunt(ctx, state.run, name, state.plateIndex).panel;
  if (state.run.over) state.overlayButton = drawOverlay(ctx, w, h, state.run, name);
}
