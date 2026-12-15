import type { CatalogOpening } from './types';
import { WHITE_E4_OPENINGS } from './whiteE4';
import { WHITE_D4_FLANK_OPENINGS } from './whiteD4Flank';

export const WHITE_OPENINGS: CatalogOpening[] = [
  ...WHITE_E4_OPENINGS,
  ...WHITE_D4_FLANK_OPENINGS,
];
