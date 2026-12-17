// The application shell: which screen is showing, the current plate, the run,
// and the loop that ticks it. The browser entry (browser.js) wires the canvas
// to this object, and the screenshot tool drives it directly. The pieces are
// app/plate-loader.js, app/click.js, app/tick.js, app/key.js, app/draw.js,
// app/keys.js, app/free-point.js and app/screenshot-state.js.
import { buildPlate } from './scene/plate.js';
import { createRun, streakMultiplier } from './state/run.js';
import { loadSave } from './state/save.js';
import { plateSeed } from './records/plate-code.js';
import { PLATES } from './records/scale.js';
import { makeLoader } from './app/plate-loader.js';
import { handleClick } from './app/click.js';
import { tickHunt } from './app/tick.js';
import { handleKey } from './app/key.js';
import { drawScreen } from './app/draw.js';
import { foundForScreenshot } from './app/screenshot-state.js';

/** Create the app on a canvas context of the given size. */
export function createApp(ctx, w, h) {
  const saved = loadSave();
  const state = {
    ctx,
    w,
    h,
    screen: 'cover',
    plateIndex: saved.plateIndex ?? 0,
    panel: null,
    overlayButton: null,
  };
  state.plate = buildPlate(plateSeed(state.plateIndex), new Set(), state.plateIndex);
  state.run = createRun(state.plate, state.plateIndex);
  state.loadPlate = makeLoader(state);

  function draw() {
    drawScreen(state);
  }

  function screenshot(count) {
    foundForScreenshot(state.run, state.plate, count);
    draw();
  }

  draw();
  return {
    draw,
    tick: (dt) => tickHunt(state, dt),
    key: (code) => {
      handleKey(state, code);
      draw();
    },
    click: (x, y) => {
      handleClick(state, x, y);
      draw();
    },
    show: (nextScreen) => {
      state.screen = nextScreen;
      draw();
    },
    foundForScreenshot: screenshot,
    get screen() { return state.screen; },
    get run() { return state.run; },
    get plate() { return state.plate; },
    get plateIndex() { return state.plateIndex; },
    get multiplier() { return streakMultiplier(state.run.streak); },
    loadPlate: state.loadPlate,
  };
}
