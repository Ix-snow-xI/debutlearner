import type { BoardColor, Exercise } from '../../core/validation/schemas';

export type OpeningCategory = '1.e4' | '1.d4' | 'Flank';

export type OpeningTag =
  | 'Aggressive'
  | 'Positional'
  | 'Solid'
  | 'Tactical'
  | 'Gambit'
  | 'Hypermodern'
  | 'System'
  | 'Open'
  | 'Semi-Open'
  | 'Closed';

export const OPENING_TAGS: readonly OpeningTag[] = [
  'Aggressive',
  'Positional',
  'Solid',
  'Tactical',
  'Gambit',
  'Hypermodern',
  'System',
  'Open',
  'Semi-Open',
  'Closed',
] as const;

export interface CatalogOpening {
  id: string;
  title: string;
  eco: string;
  color: BoardColor;
  category: OpeningCategory;
  tags: OpeningTag[];
  description: string;
  variations: string[];
  pgn: string;
  exercisesBySanPly: Record<string, Exercise>;
}
