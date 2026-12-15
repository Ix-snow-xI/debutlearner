import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  BLACK_OPENINGS,
  DEFAULT_STARTER_IDS,
  OPENING_CATALOG,
  OPENING_TAGS,
  WHITE_OPENINGS,
  type OpeningCategory,
  type OpeningTag,
} from '../../src/data/catalog';
import { importPgnToNodes } from '../../src/core/chess/pgnImport';
import {
  ExerciseSchema,
  RepertoireNodeSchema,
  type CardRecord,
  type Repertoire,
  type RepertoireNode,
} from '../../src/core/validation/schemas';
import {
  addCatalogOpeningsToRepertoire,
  addCatalogOpeningToRepertoire,
  db,
  deleteRepertoire,
  ensureSeeded,
  syncCatalogOpeningInRepertoire,
  type MetaEntry,
} from '../../src/data/local/db';

const VALID_CATEGORIES = new Set<OpeningCategory>(['1.e4', '1.d4', 'Flank']);
const VALID_TAGS = new Set<OpeningTag>(OPENING_TAGS);
const ECO_PATTERN = /^[A-E]\d{2}(-[A-E]\d{2})?$/;

describe('OPENING_CATALOG integrity', () => {
  it('has 50 openings (25 White, 25 Black) with unique ids, valid ECO codes, tags, variations, and colors/categories', () => {
    expect(WHITE_OPENINGS).toHaveLength(25);
    expect(BLACK_OPENINGS).toHaveLength(25);
    expect(OPENING_CATALOG).toHaveLength(50);
    expect(OPENING_CATALOG).toEqual([...WHITE_OPENINGS, ...BLACK_OPENINGS]);

    const seenIds = new Set<string>();
    for (const opening of OPENING_CATALOG) {
      expect(opening.id.trim().length, `empty id`).toBeGreaterThan(0);
      expect(seenIds.has(opening.id), `duplicate id: ${opening.id}`).toBe(false);
      seenIds.add(opening.id);

      expect(opening.title.trim().length, `${opening.id} empty title`).toBeGreaterThan(0);
      expect(opening.description.trim().length, `${opening.id} empty description`).toBeGreaterThan(0);
      expect(opening.eco, `${opening.id} invalid ECO: ${opening.eco}`).toMatch(ECO_PATTERN);
      expect(['w', 'b']).toContain(opening.color);
      expect(VALID_CATEGORIES.has(opening.category), `${opening.id} invalid category`).toBe(true);

      expect(opening.tags.length, `${opening.id} needs >=2 tags`).toBeGreaterThanOrEqual(2);
      const uniqueTags = new Set(opening.tags);
      expect(uniqueTags.size, `${opening.id} duplicate tags`).toBe(opening.tags.length);
      for (const tag of opening.tags) {
        expect(VALID_TAGS.has(tag), `${opening.id} invalid tag: ${tag}`).toBe(true);
      }

      expect(opening.variations.length, `${opening.id} needs >=6 variations`).toBeGreaterThanOrEqual(6);
      for (const v of opening.variations) {
        expect(v.trim().length, `${opening.id} blank variation`).toBeGreaterThan(0);
      }
    }

    for (const w of WHITE_OPENINGS) {
      expect(w.color).toBe('w');
    }
    for (const b of BLACK_OPENINGS) {
      expect(b.color).toBe('b');
    }

    for (const starterId of DEFAULT_STARTER_IDS) {
      expect(seenIds.has(starterId), `missing default starter ${starterId}`).toBe(true);
    }
  });

  it('parses every catalog PGN with 0 warnings, 0 conflicts, >0 user moves, and valid exercises', () => {
    for (const opening of OPENING_CATALOG) {
      const parsed = importPgnToNodes(opening.pgn, opening.id, opening.color);

      expect(parsed.warnings, `${opening.id} PGN warnings`).toEqual([]);
      expect(parsed.conflicts, `${opening.id} PGN conflicts`).toEqual([]);
      expect(parsed.nodes.length, `${opening.id} parsed nodes`).toBeGreaterThan(0);

      const userMoves = parsed.nodes.filter((n) => n.isUserMove);
      expect(userMoves.length, `${opening.id} user moves`).toBeGreaterThan(0);

      for (const node of parsed.nodes) {
        expect(() => RepertoireNodeSchema.parse(node), `${opening.id} node ${node.san}:${node.ply}`).not.toThrow();
      }

      const exerciseEntries = Object.entries(opening.exercisesBySanPly);
      expect(exerciseEntries.length, `${opening.id} needs >=2 exercises`).toBeGreaterThanOrEqual(2);
      const sanPlySet = new Set(parsed.nodes.map((n) => `${n.san}:${n.ply}`));
      for (const [key, exercise] of exerciseEntries) {
        expect(sanPlySet.has(key), `${opening.id} missing exercise key ${key}`).toBe(true);
        expect(() => ExerciseSchema.parse(exercise), `${opening.id} invalid exercise ${key}`).not.toThrow();
      }
    }
  });
});

describe('catalog repertoire DB lifecycle', () => {
  let repertoiresMap: Map<string, Repertoire>;
  let nodesMap: Map<string, RepertoireNode>;
  let cardsMap: Map<string, CardRecord>;
  let metaMap: Map<string, MetaEntry>;

  beforeEach(() => {
    repertoiresMap = new Map();
    nodesMap = new Map();
    cardsMap = new Map();
    metaMap = new Map();

    vi.spyOn(db, 'transaction').mockImplementation((async (...args: unknown[]) => {
      const cb = args[args.length - 1] as () => Promise<unknown>;
      return cb();
    }) as unknown as typeof db.transaction);

    vi.spyOn(db.repertoires, 'get').mockImplementation((async (id: string) => {
      return repertoiresMap.get(id);
    }) as unknown as typeof db.repertoires.get);

    vi.spyOn(db.repertoires, 'put').mockImplementation((async (rep: Repertoire) => {
      repertoiresMap.set(rep.id, rep);
      return rep.id;
    }) as unknown as typeof db.repertoires.put);

    vi.spyOn(db.repertoires, 'delete').mockImplementation((async (id: string) => {
      repertoiresMap.delete(id);
    }) as unknown as typeof db.repertoires.delete);

    vi.spyOn(db.repertoires, 'count').mockImplementation((async () => {
      return repertoiresMap.size;
    }) as unknown as typeof db.repertoires.count);

    vi.spyOn(db.repertoires, 'toCollection').mockImplementation((() => ({
      primaryKeys: async () => Array.from(repertoiresMap.keys()),
    })) as unknown as typeof db.repertoires.toCollection);

    vi.spyOn(db.nodes, 'where').mockImplementation(((index: string) => {
      if (index !== 'repertoireId') {
        throw new Error(`Unexpected nodes.where index: ${index}`);
      }
      return {
        equals: (repId: string) => ({
          count: async () =>
            Array.from(nodesMap.values()).filter((n) => n.repertoireId === repId).length,
          delete: async () => {
            let deleted = 0;
            for (const [k, v] of nodesMap.entries()) {
              if (v.repertoireId === repId) {
                nodesMap.delete(k);
                deleted++;
              }
            }
            return deleted;
          },
        }),
      };
    }) as unknown as typeof db.nodes.where);

    vi.spyOn(db.nodes, 'bulkPut').mockImplementation((async (items: RepertoireNode[]) => {
      for (const item of items) {
        nodesMap.set(item.id, item);
      }
      return items.length;
    }) as unknown as typeof db.nodes.bulkPut);

    vi.spyOn(db.cards, 'toCollection').mockImplementation((() => ({
      primaryKeys: async () => Array.from(cardsMap.keys()),
    })) as unknown as typeof db.cards.toCollection);

    vi.spyOn(db.cards, 'bulkPut').mockImplementation((async (items: CardRecord[]) => {
      for (const item of items) {
        cardsMap.set(item.cardKey, item);
      }
      return items.length;
    }) as unknown as typeof db.cards.bulkPut);

    vi.spyOn(db.meta, 'get').mockImplementation((async (key: string) => {
      return metaMap.get(key);
    }) as unknown as typeof db.meta.get);

    vi.spyOn(db.meta, 'put').mockImplementation((async (entry: MetaEntry) => {
      metaMap.set(entry.key, entry);
      return entry.key;
    }) as unknown as typeof db.meta.put);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('adds, deduplicates, removes, and re-adds a catalog opening while preserving FSRS cards', async () => {
    const opening = OPENING_CATALOG.find((o) => o.id === 'catalog-italian-white') ?? OPENING_CATALOG[0];

    const added = await addCatalogOpeningToRepertoire(opening);
    expect(added.repertoire.id).toBe(opening.id);
    expect(added.repertoire.source).toBe('bundled');
    expect(added.nodeCount).toBeGreaterThan(0);
    expect(added.newCardCount).toBeGreaterThan(0);
    expect(repertoiresMap.has(opening.id)).toBe(true);

    // Idempotent re-add while already present
    const duplicate = await addCatalogOpeningToRepertoire(opening);
    expect(duplicate.repertoire.id).toBe(opening.id);
    expect(duplicate.nodeCount).toBe(added.nodeCount);
    expect(duplicate.newCardCount).toBe(0);

    // Simulate user review progress on an FSRS card
    const firstCardKey = Array.from(cardsMap.keys())[0];
    const originalCard = cardsMap.get(firstCardKey)!;
    const reviewedCard: CardRecord = {
      ...originalCard,
      reps: 5,
      stability: 12.5,
      state: 2,
    };
    cardsMap.set(firstCardKey, reviewedCard);

    // Remove the opening: repertoire + nodes deleted, FSRS cards preserved
    await deleteRepertoire(opening.id);
    expect(repertoiresMap.has(opening.id)).toBe(false);
    expect(Array.from(nodesMap.values()).filter((n) => n.repertoireId === opening.id)).toHaveLength(0);
    expect(cardsMap.get(firstCardKey)?.reps).toBe(5);
    expect(cardsMap.get(firstCardKey)?.stability).toBe(12.5);

    // Re-add the opening: existing FSRS cards are preserved without creating duplicates
    const readded = await addCatalogOpeningToRepertoire(opening);
    expect(readded.repertoire.id).toBe(opening.id);
    expect(readded.nodeCount).toBe(added.nodeCount);
    expect(readded.newCardCount).toBe(0);
    expect(cardsMap.get(firstCardKey)?.reps).toBe(5);
    expect(cardsMap.get(firstCardKey)?.stability).toBe(12.5);
  });

  it('ensureSeeded seeds starters once and does not re-seed after user removes all openings', async () => {
    await ensureSeeded();
    expect(Array.from(repertoiresMap.keys()).sort()).toEqual([...DEFAULT_STARTER_IDS].sort());
    expect(metaMap.get('seeded')?.value).toBe('true');

    // User removes all openings
    for (const id of Array.from(repertoiresMap.keys())) {
      await deleteRepertoire(id);
    }
    expect(repertoiresMap.size).toBe(0);

    // Calling ensureSeeded again (e.g. on page reload) must NOT resurrect starters
    await ensureSeeded();
    expect(repertoiresMap.size).toBe(0);
  });

  it('syncCatalogOpeningInRepertoire refreshes nodes/description/exercises while preserving FSRS cards and createdAt', async () => {
    const opening = OPENING_CATALOG.find((o) => o.id === 'catalog-italian-white') ?? OPENING_CATALOG[0];
    const initial = await addCatalogOpeningToRepertoire(opening);

    // Pin a distinct earlier createdAt and simulate reviewed FSRS progress
    const originalCreatedAt = '2025-01-01T00:00:00.000Z';
    repertoiresMap.set(opening.id, { ...initial.repertoire, createdAt: originalCreatedAt });

    const firstCardKey = Array.from(cardsMap.keys())[0];
    const reviewedCard: CardRecord = {
      ...cardsMap.get(firstCardKey)!,
      reps: 7,
      stability: 18.2,
      state: 2,
    };
    cardsMap.set(firstCardKey, reviewedCard);

    const updatedOpening = {
      ...opening,
      description: 'Updated catalog description with extra sidelines.',
    };

    const synced = await syncCatalogOpeningInRepertoire(updatedOpening);
    expect(synced.repertoire.id).toBe(opening.id);
    expect(synced.repertoire.description).toBe(updatedOpening.description);
    expect(synced.repertoire.createdAt).toBe(originalCreatedAt);
    expect(synced.nodeCount).toBe(initial.nodeCount);
    expect(synced.newCardCount).toBe(0);
    expect(cardsMap.get(firstCardKey)?.reps).toBe(7);
    expect(cardsMap.get(firstCardKey)?.stability).toBe(18.2);
  });

  it('addCatalogOpeningsToRepertoire bulk adds new openings and skips already-added ones', async () => {
    const sample = OPENING_CATALOG.slice(0, 4);
    await addCatalogOpeningToRepertoire(sample[0]);

    const result = await addCatalogOpeningsToRepertoire(sample);
    expect(result.skippedCount).toBe(1);
    expect(result.added).toHaveLength(3);
    expect(result.added.map((r) => r.repertoire.id)).toEqual(sample.slice(1).map((o) => o.id));
    expect(repertoiresMap.size).toBe(4);

    // Calling again skips all 4
    const secondPass = await addCatalogOpeningsToRepertoire(sample);
    expect(secondPass.skippedCount).toBe(4);
    expect(secondPass.added).toHaveLength(0);
  });
});
