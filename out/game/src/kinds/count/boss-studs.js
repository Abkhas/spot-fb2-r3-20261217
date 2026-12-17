// Studs on a bronze-mounted vessel: one stud fewer.
import { defineKind, FAMILY } from '../define.js';
import { countPainter } from './marks.js';

export const bossStuds = defineKind(FAMILY.count, 'boss-studs', 'Boss studs', countPainter('square', 28, 5));
