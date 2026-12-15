import type { CatalogOpening } from './types';
import { WHITE_OPENINGS } from './whiteOpenings';
import { BLACK_OPENINGS } from './blackOpenings';

export type { CatalogOpening, OpeningCategory, OpeningTag } from './types';
export { OPENING_TAGS } from './types';
export { WHITE_OPENINGS } from './whiteOpenings';
export { BLACK_OPENINGS } from './blackOpenings';

export const OPENING_CATALOG: CatalogOpening[] = [...WHITE_OPENINGS, ...BLACK_OPENINGS];

export const DEFAULT_STARTER_IDS = [
  'catalog-italian-white',
  'catalog-sicilian-najdorf-black',
] as const;
