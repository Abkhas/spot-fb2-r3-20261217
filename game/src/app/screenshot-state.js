// A deterministic mid-hunt state for the screenshots: find the first count
// slips, let the Warden take one, ring a hint, and miss once, so the frame shows
// every marker the brief asks the cover to prove.
import { tap } from '../state/actions.js';
import { rivalName } from '../state/rival.js';
import { logRival } from '../state/log.js';
import { useHint } from '../state/hint.js';
import { freePoint } from './free-point.js';

/** Arrange the run into the screenshot state. */
export function foundForScreenshot(run, plate, count) {
  const order = plate.spots.map((spot, i) => i).slice(0, count);
  for (const index of order) {
    const spot = plate.spots[index];
    tap(run, spot.rect.x + spot.rect.w / 2, spot.rect.y + spot.rect.h / 2, index);
  }
  // The Warden takes one unfound slip from the middle of the plate.
  const taken = run.plate.spots.findIndex((spot, i) => !run.found.has(i) && !run.rivalRemoved.has(i));
  run.rivalRemoved.add(taken);
  run.takenPot += 40;
  logRival(run, plate.spots[taken], taken, rivalName());
  run.rivalNextIn = 11.4;
  useHint(run);
  // One wrong tap: a point inside the altered panel that holds no slip.
  const free = freePoint(run.plate);
  tap(run, free.x, free.y);
  run.elapsed = 2.2;
}
