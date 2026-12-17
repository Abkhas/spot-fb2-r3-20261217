// One page per screenshot: reads the shot's settings from the query string,
// draws that screen of the app on the full 1024 by 640 canvas, and marks the
// page ready so headless Chrome can capture it. Used by tools/shots.sh.
import { createApp } from '../src/app.js';

const params = new URLSearchParams(location.search);
const found = Number(params.get('found') ?? 0);
const plate = Number(params.get('plate') ?? 0);
const screen = params.get('screen') ?? 'cover';

const half = params.get('half') === '1';
const W = half ? 512 : 1024;
const H = half ? 320 : 640;
const canvas = document.getElementById('stage');
canvas.width = W;
canvas.height = H;
canvas.style.width = `${W}px`;
canvas.style.height = `${H}px`;
const ctx = canvas.getContext('2d');
ctx.scale(W / 1024, H / 640);
const app = createApp(ctx, 1024, 640);
if (plate) app.loadPlate(plate);
if (screen === 'cover') {
  app.show('cover');
  if (found) app.foundForScreenshot(found);
} else if (screen === 'hunt') {
  app.show('hunt');
  app.foundForScreenshot(found);
  if (params.get('over') === '1') {
    app.run.over = true;
    app.draw();
  }
} else if (screen === 'codex') {
  app.show('codex');
} else if (screen === 'atlas') {
  app.show('atlas');
}
document.title = `shot:${screen}`;
document.body.dataset.ready = 'true';
