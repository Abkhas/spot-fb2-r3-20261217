// The tools bar: the lamp and the loupe with their keys and charges, and the
// blind-tap warning with its expected value stated as a number.
import { bodyFont, THEME } from './theme.js';

/** Draw the tools bar at (x, y), w wide; ev is the blind tap's expected value. */
export function drawTools(ctx, x, y, w, lampCharges, loupeOn, ev) {
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  const chip = (cx, key, name, extra, on) => {
    ctx.fillStyle = on ? 'rgba(217,164,65,0.3)' : 'rgba(27,19,13,0.5)';
    ctx.fillRect(cx, y - 9, 118, 18);
    ctx.strokeStyle = on ? THEME.gold : 'rgba(217,164,65,0.4)';
    ctx.lineWidth = 1;
    ctx.strokeRect(cx + 0.5, y - 8.5, 117, 17);
    ctx.font = bodyFont(9, 'bold');
    ctx.fillStyle = THEME.goldBright;
    ctx.fillText(`[${key}]`, cx + 6, y);
    ctx.font = bodyFont(9);
    ctx.fillStyle = THEME.paper;
    ctx.fillText(name, cx + 26, y);
    ctx.textAlign = 'right';
    ctx.fillStyle = THEME.inkSoft;
    ctx.fillText(extra, cx + 112, y);
    ctx.textAlign = 'left';
  };
  chip(x, 'H', 'UV lamp', lampCharges > 0 ? `+10s · ${lampCharges}` : 'spent', lampCharges > 0);
  chip(x + 124, 'Z', 'Loupe', loupeOn ? '2.2x on' : '2.2x', loupeOn);
  // The blind-tap warning: its expected value is negative, and by how much.
  const bx = x + 254;
  ctx.font = bodyFont(9, 'bold');
  ctx.fillStyle = THEME.lost;
  ctx.fillText(`BLIND TAP  EV ${ev >= 0 ? '+' : ''}${ev.toFixed(1)}`, bx, y - 3);
  ctx.font = bodyFont(8);
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText(ev < 0 ? 'a guess pays less than it costs' : 'the last slip: a hit for sure', bx, y + 8);
}
