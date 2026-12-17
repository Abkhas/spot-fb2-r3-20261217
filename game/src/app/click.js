// What a click means: on the cover it starts the hunt; on a hunt it is a tap
// inside the altered panel (a guess, or a miss), or the overlay's next button.
import { tap } from '../state/actions.js';
import { shimmerCovers } from '../state/shimmer-sweep.js';

/** Handle a click at (x, y); state is the app's mutable record. */
export function handleClick(state, x, y) {
  if (state.screen === 'cover') {
    state.screen = 'hunt';
    return;
  }
  if (state.screen !== 'hunt' || !state.panel) return;
  if (state.run.over) {
    const b = state.overlayButton;
    if (b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) state.loadPlate(state.plateIndex + 1);
    return;
  }
  const panel = state.panel;
  if (x >= panel.x && x <= panel.x + panel.w && y >= panel.y && y <= panel.y + panel.h) {
    const scale = panel.scale ?? 1;
    const px = (x - panel.x) / scale;
    const py = (y - panel.y) / scale;
    // The shimmer decides what a tap can know: while the band hides a point,
    // even a hinted slip there is a blind guess. Outside it, a hint counts.
    const pw = state.run.plate.left.width ?? 458;
    const hidden = shimmerCovers(state.run.elapsed, px / pw);
    const known = !hidden && state.run.hintAt >= 0 ? state.run.hintAt : null;
    tap(state.run, px, py, known);
  }
}
