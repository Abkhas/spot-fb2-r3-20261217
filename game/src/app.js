// The application shell: which screen is showing, the current plate, the run,
// and the loop that ticks it. The browser entry (main.ts) wires the canvas to
// this object, and the screenshot tool drives it directly.
import { buildPlate } from './scene/plate.js';
import { createRun, streakMultiplier } from './state/run.js';
import { tap, useLamp, toggleLoupe, bank, carry } from './state/actions.js';
import { tickRival } from './state/rival.js';
import { actionOf } from './state/input.js';
import { drawHunt } from './screens/hunt.js';
import { drawCover } from './screens/cover.js';
import { drawCodex } from './screens/codex.js';
import { drawAtlas } from './screens/atlas.js';
import { drawOverlay } from './screens/overlay.js';
import { plateSeed } from './records/plate-code.js';
import { plateName, PLATES_PER_FIRING } from './records/scale.js';

/** Create the app on a canvas context of the given size. */
export function createApp(ctx, w, h) {
  let plateIndex = 0;
  let screen = 'cover';
  let plate = buildPlate(plateSeed(0));
  let run = createRun(plate, 0);
  let panel = null;
  let overlayButton = null;

  function loadPlate(index) {
    plateIndex = ((index % 2592) + 2592) % 2592;
    plate = buildPlate(plateSeed(plateIndex));
    run = createRun(plate, plateIndex);
    overlayButton = null;
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const name = plateName(plateIndex);
    if (screen === 'codex') {
      drawCodex(ctx, w, h);
      return;
    }
    if (screen === 'atlas') {
      drawAtlas(ctx, w, h, plateIndex);
      return;
    }
    if (screen === 'cover') {
      const out = drawCover(ctx, w, h, plate, name, run);
      panel = out.panel;
      return;
    }
    const out = drawHunt(ctx, run, name);
    panel = out.panel;
    if (run.over) overlayButton = drawOverlay(ctx, w, h, run, name);
  }

  function tick(dt) {
    if (screen !== 'hunt' || run.over) return;
    run.seconds -= dt;
    run.elapsed += dt;
    if (run.seconds <= 0) {
      run.seconds = 0;
      run.over = true;
    }
    tickRival(run, dt);
  }

  function key(code) {
    const action = actionOf(code);
    if (action === 'codex') {
      screen = screen === 'codex' ? 'hunt' : 'codex';
      return draw();
    }
    if (action === 'atlas') {
      screen = screen === 'atlas' ? 'hunt' : 'atlas';
      return draw();
    }
    if (action === 'back') {
      screen = 'hunt';
      return draw();
    }
    if (screen === 'cover') {
      if (action === 'confirm') screen = 'hunt';
      return draw();
    }
    if (screen !== 'hunt') return draw();
    if (run.over) {
      if (action === 'confirm') loadPlate(plateIndex + 1);
      return draw();
    }
    if (action === 'lamp') useLamp(run);
    else if (action === 'loupe') toggleLoupe(run);
    else if (action === 'bank') bank(run);
    else if (action === 'carry') carry(run);
    draw();
  }

  function click(x, y) {
    if (screen === 'cover') {
      screen = 'hunt';
      return draw();
    }
    if (screen !== 'hunt' || !panel) return;
    if (run.over) {
      if (overlayButton && x >= overlayButton.x && x <= overlayButton.x + overlayButton.w && y >= overlayButton.y && y <= overlayButton.y + overlayButton.h) {
        loadPlate(plateIndex + 1);
      }
      return draw();
    }
    if (x >= panel.x && x <= panel.x + panel.w && y >= panel.y && y <= panel.y + panel.h) {
      const scale = panel.scale ?? 1;
      tap(run, (x - panel.x) / scale, (y - panel.y) / scale);
      draw();
    }
  }

  function show(nextScreen) {
    screen = nextScreen;
    draw();
  }

  function foundForScreenshot(count) {
    // A deterministic mid-hunt state for the screenshots: find the first count slips.
    const order = plate.spots.map((spot, i) => i).slice(0, count);
    for (const index of order) {
      const spot = plate.spots[index];
      tap(run, spot.rect.x + spot.rect.w / 2, spot.rect.y + spot.rect.h / 2, index);
    }
    draw();
  }

  return {
    draw,
    tick,
    key,
    click,
    show,
    foundForScreenshot,
    get screen() { return screen; },
    get run() { return run; },
    get plate() { return plate; },
    get plateIndex() { return plateIndex; },
    get multiplier() { return streakMultiplier(run.streak); },
    loadPlate,
  };
}
