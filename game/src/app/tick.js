// The clock: a hunt's seconds drain while it is on screen and not over, the
// shimmer's time advances, and the Warden's countdown ticks with them.
import { tickRival } from '../state/rival.js';

/** Advance a hunt by dt seconds; state is the app's mutable record. */
export function tickHunt(state, dt) {
  const { run } = state;
  if (state.screen !== 'hunt' || run.over) return;
  run.seconds -= dt;
  run.elapsed += dt;
  if (run.seconds <= 0) {
    run.seconds = 0;
    run.over = true;
  }
  tickRival(run, dt);
}
