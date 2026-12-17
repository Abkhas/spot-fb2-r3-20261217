// Diamond tiles in a border: one tile short.
import { defineKind, FAMILY } from '../define.js';
import { countPainter } from './marks.js';

export const tileDiamonds = defineKind(FAMILY.count, 'tile-diamonds', 'Tile diamonds', countPainter('square', 195, 7));
