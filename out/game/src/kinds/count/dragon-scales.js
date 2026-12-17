// Scales on a painted dragon: one scale more.
import { defineKind, FAMILY } from '../define.js';
import { countPainter } from './marks.js';

export const dragonScales = defineKind(FAMILY.count, 'dragon-scales', 'Dragon scales', countPainter('petal', 12, 9));
