// Weave strands in a carrying basket: one strand short.
import { defineKind, FAMILY } from '../define.js';
import { countPainter } from './marks.js';

export const basketWeave = defineKind(FAMILY.count, 'basket-weave', 'Basket weave', countPainter('dash', 40, 6));
