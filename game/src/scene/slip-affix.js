// An affix changes what a slip's paint looks like without moving its hit area:
// half shows the kind's right half, mirror flips it, twin draws it twice. One
// affix per file: affix-half.js, affix-mirror.js and affix-twin.js.
import { paintHalf } from './affix-half.js';
import { paintMirror } from './affix-mirror.js';
import { paintTwin } from './affix-twin.js';

const AFFIX_PAINTERS = {
  half: paintHalf,
  mirror: paintMirror,
  twin: paintTwin,
};

/** Paint one slip's kind inside inner, transformed by its affix. */
export function paintAffixed(target, spot, affix, stream, inner) {
  const paint = AFFIX_PAINTERS[affix?.id];
  if (paint) paint(target, spot, stream, inner);
  else spot.kind.paint(target, inner, stream);
}
