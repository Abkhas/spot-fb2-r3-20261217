// Petals of a painted lotus: one petal fewer.
import { defineKind, FAMILY } from '../define.js';
import { countPainter } from './marks.js';

export const lotusPetals = defineKind(FAMILY.count, 'lotus-petals', 'Lotus petals', countPainter('petal', 340, 8));
