// One vessel's outline changes: the same footprint, a different body shape
// (e.g. a shoulder-rounded jar becomes a straight-sided one). The profiles are
// vessel-bodies.js and the path is profile-path.js.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';
import { INK } from '../../core/palette.js';
import { BODIES } from './vessel-bodies.js';
import { profilePath } from './profile-path.js';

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
