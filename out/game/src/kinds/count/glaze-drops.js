// Glaze drops along a rim: one drop fewer.
import { defineKind, FAMILY } from '../define.js';
import { countPainter } from './marks.js';

export const glazeDrops = defineKind(FAMILY.count, 'glaze-drops', 'Glaze drops', countPainter('petal', 150, 6));
