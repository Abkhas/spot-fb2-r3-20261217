// The pegs that hold a kiln shelf: one peg appears or disappears.
import { defineKind, FAMILY } from '../define.js';
import { countPainter } from './marks.js';

export const shelfPegs = defineKind(FAMILY.count, 'shelf-pegs', 'Shelf pegs', countPainter('dot', 25, 6));
