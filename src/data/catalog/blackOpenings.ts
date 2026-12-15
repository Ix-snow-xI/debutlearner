import type { CatalogOpening } from './types';
import { BLACK_E4_OPENINGS } from './blackE4';
import { BLACK_D4_FLANK_OPENINGS } from './blackD4Flank';

export const BLACK_OPENINGS: CatalogOpening[] = [
  ...BLACK_E4_OPENINGS,
  ...BLACK_D4_FLANK_OPENINGS,
];
