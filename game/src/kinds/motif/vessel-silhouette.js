// One vessel's outline changes: the same footprint, a different body shape
// (e.g. a shoulder-rounded jar becomes a straight-sided one).
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';
import { INK } from '../../core/palette.js';

const BODIES = [
  // [shoulderPull, bellyPull, neckWidth] each drawn as a three-point profile
  { shoulder: 0.62, belly: 0.96, neck: 0.34 },
  { shoulder: 0.9, belly: 0.78, neck: 0.42 },
  { shoulder: 0.5, belly: 0.86, neck: 0.5 },
  { shoulder: 0.82, belly: 0.9, neck: 0.26 },
];

function profilePath(ctx, x, y, w, h, body) {
  const cx = x + w / 2;
  const neck = w * body.neck;
  const shoulderY = y + h * 0.28;
  const bellyY = y + h * 0.66;
  ctx.beginPath();
  ctx.moveTo(cx - neck / 2, y);
  ctx.quadraticCurveTo(cx - w * body.shoulder, shoulderY, cx - w * body.belly / 2, bellyY);
  ctx.quadraticCurveTo(cx - w * 0.4, y + h, cx, y + h);
  ctx.quadraticCurveTo(cx + w * 0.4, y + h, cx + w * body.belly / 2, bellyY);
  ctx.quadraticCurveTo(cx + w * body.shoulder, shoulderY, cx + neck / 2, y);
  ctx.closePath();
}

export const vesselSilhouette = defineKind(FAMILY.form, 'vessel-silhouette', 'Vessel silhouette', (ctx, rect, stream) => {
  const body = stream.pick(BODIES);
  const x = rect.x + rect.w * 0.16;
  const y = rect.y + rect.h * 0.08;
  const w = rect.w * 0.68;
  const h = rect.h * 0.84;
  profilePath(ctx, x, y, w, h, body);
  ctx.fillStyle = hsl(28, 0.55, 0.4, 0.85);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.stroke();
});
