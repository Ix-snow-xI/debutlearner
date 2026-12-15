import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  db,
  deletePuzzlePack,
  ensureStarterPuzzlesSeeded,
  exportBackupJson,
  importBackupJson,
  importPuzzlePackJson,
  recordPuzzleOutcome,
} from '../../src/data/local/db';
import { MAX_BACKUP_BYTES } from '../../src/core/validation/security';

const SAMPLE_PACK_JSON = JSON.stringify({
  version: 1,
  id: 'starter-tactics',
  title: 'Starter Tactics',
  puzzles: [
    {
      number: 1,
      chapter: 'Mates',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
      moves: [{ san: 'Qxf7#', altSans: ['Qh5'] }],
    },
  ],
});

describe('puzzle DB helpers', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('validates size and structure in importPuzzlePackJson and writes transactionally', async () => {
    const oversized = 'a'.repeat(MAX_BACKUP_BYTES + 1);
    await expect(importPuzzlePackJson(oversized)).rejects.toThrow(/maximum allowed size/i);

    await expect(importPuzzlePackJson('{"__proto__":{}}')).rejects.toThrow(/Disallowed JSON key/);

    await expect(importPuzzlePackJson(JSON.stringify({ title: '' }))).rejects.toThrow();

    const getPack = vi.spyOn(db.puzzlePacks, 'get').mockResolvedValue(undefined);
    const putPack = vi.spyOn(db.puzzlePacks, 'put').mockResolvedValue('starter-tactics');
    const delPuzzles = vi.fn().mockResolvedValue(0);
    const eqPuzzles = vi.fn().mockReturnValue({ delete: delPuzzles });
    vi.spyOn(db.puzzles, 'where').mockReturnValue({ equals: eqPuzzles } as never);
    const bulkPutPuzzles = vi.spyOn(db.puzzles, 'bulkPut').mockResolvedValue('starter-tactics-p1');
    vi.spyOn(db, 'transaction').mockImplementation((async (...args: unknown[]) => {
      const fn = args[args.length - 1] as () => Promise<unknown>;
      return fn();
    }) as never);

    const out = await importPuzzlePackJson(SAMPLE_PACK_JSON, 'bundled');
    expect(out.pack.id).toBe('starter-tactics');
    expect(out.pack.source).toBe('bundled');
    expect(out.puzzleCount).toBe(1);
    expect(getPack).toHaveBeenCalledWith('starter-tactics');
    expect(putPack).toHaveBeenCalledTimes(1);
    expect(eqPuzzles).toHaveBeenCalledWith('starter-tactics');
    expect(bulkPutPuzzles).toHaveBeenCalledTimes(1);
  });

  it('ensureStarterPuzzlesSeeded no-ops offline and seeds once when online', async () => {
    vi.spyOn(db.meta, 'get').mockResolvedValue(undefined);
    const putMeta = vi.spyOn(db.meta, 'put').mockResolvedValue('starterPuzzlesSeeded');
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    await expect(ensureStarterPuzzlesSeeded()).resolves.toBeUndefined();
    expect(putMeta).not.toHaveBeenCalled();

    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(() =>
        Promise.resolve(new Response(SAMPLE_PACK_JSON, { status: 200 })),
      ),
    );
    vi.spyOn(db.puzzlePacks, 'get').mockResolvedValue(undefined);
    vi.spyOn(db.puzzlePacks, 'put').mockResolvedValue('starter-tactics');
    vi.spyOn(db.puzzles, 'where').mockReturnValue({
      equals: vi.fn().mockReturnValue({ delete: vi.fn().mockResolvedValue(0) }),
    } as never);
    vi.spyOn(db.puzzles, 'bulkPut').mockResolvedValue('starter-tactics-p1');
    vi.spyOn(db, 'transaction').mockImplementation((async (...args: unknown[]) => {
      const fn = args[args.length - 1] as () => Promise<unknown>;
      return fn();
    }) as never);

    await ensureStarterPuzzlesSeeded();
    expect(putMeta).toHaveBeenCalledWith({ key: 'starterPuzzlesSeeded_v2', value: '1' });
    expect(putMeta).toHaveBeenCalledWith({ key: 'polgar5334Seeded_v2', value: '1' });
  });

  it('recordPuzzleOutcome updates puzzle status, creates puzzle card, logs review, and updates streak', async () => {
    const updatePuzzle = vi.spyOn(db.puzzles, 'update').mockResolvedValue(1);
    vi.spyOn(db.cards, 'get').mockResolvedValue(undefined);
    const putCard = vi.spyOn(db.cards, 'put').mockResolvedValue('k');
    const addLog = vi.spyOn(db.reviewLog, 'add').mockResolvedValue('id');
    vi.spyOn(db.meta, 'get').mockResolvedValue(undefined);
    const bulkPutMeta = vi.spyOn(db.meta, 'bulkPut').mockResolvedValue('streak');
    vi.spyOn(db, 'transaction').mockImplementation((async (...args: unknown[]) => {
      const fn = args[args.length - 1] as () => Promise<unknown>;
      return fn();
    }) as never);

    const card = await recordPuzzleOutcome(
      {
        id: 'starter-tactics-p1',
        positionKey: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq -',
        solutionUcis: ['f3f7'],
        altUcisByPly: { '0': ['f3h5'] },
      },
      { solvedCleanly: true, rating: 3, durationMs: 2400 },
    );

    expect(card.cardKind).toBe('puzzle');
    expect(card.acceptedUcis).toEqual(['f3f7', 'f3h5']);
    expect(card.reps).toBe(1);
    expect(updatePuzzle).toHaveBeenCalledWith(
      'starter-tactics-p1',
      expect.objectContaining({ status: 'solved', lastAttemptedAt: expect.any(String) }),
    );
    expect(addLog).toHaveBeenCalledWith(
      expect.objectContaining({ cardKind: 'puzzle', rating: 3, durationMs: 2400 }),
    );
    expect(putCard).toHaveBeenCalledTimes(1);
    expect(bulkPutMeta).toHaveBeenCalledTimes(1);
  });

  it('deletePuzzlePack, exportBackupJson, and importBackupJson handle puzzlePacks and puzzles', async () => {
    const delPuzzles = vi.fn().mockResolvedValue(1);
    vi.spyOn(db.puzzles, 'where').mockReturnValue({
      equals: vi.fn().mockReturnValue({ delete: delPuzzles }),
    } as never);
    const delPack = vi.spyOn(db.puzzlePacks, 'delete').mockResolvedValue();
    vi.spyOn(db, 'transaction').mockImplementation((async (...args: unknown[]) => {
      const fn = args[args.length - 1] as () => Promise<unknown>;
      return fn();
    }) as never);

    await deletePuzzlePack('starter-tactics');
    expect(delPuzzles).toHaveBeenCalledTimes(1);
    expect(delPack).toHaveBeenCalledWith('starter-tactics');

    const pack = {
      id: 'starter-tactics',
      title: 'Starter Tactics',
      source: 'bundled' as const,
      puzzleCount: 1,
      chapters: ['Mates'],
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    };
    const puzzle = {
      id: 'starter-tactics-p1',
      packId: 'starter-tactics',
      number: 1,
      chapter: 'Mates',
      fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
      positionKey: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq -',
      sideToMove: 'w' as const,
      prompt: 'White to move',
      solutionUcis: ['f3f7'],
      solutionSans: ['Qxf7#'],
      status: 'unsolved' as const,
    };

    vi.spyOn(db.repertoires, 'toArray').mockResolvedValue([]);
    vi.spyOn(db.nodes, 'toArray').mockResolvedValue([]);
    vi.spyOn(db.cards, 'toArray').mockResolvedValue([]);
    vi.spyOn(db.reviewLog, 'toArray').mockResolvedValue([]);
    vi.spyOn(db.puzzlePacks, 'toArray').mockResolvedValue([pack]);
    vi.spyOn(db.puzzles, 'toArray').mockResolvedValue([puzzle]);

    const json = await exportBackupJson();
    const parsed = JSON.parse(json) as { puzzlePacks: unknown[]; puzzles: unknown[] };
    expect(parsed.puzzlePacks).toHaveLength(1);
    expect(parsed.puzzles).toHaveLength(1);

    vi.spyOn(db.repertoires, 'clear').mockResolvedValue();
    vi.spyOn(db.nodes, 'clear').mockResolvedValue();
    vi.spyOn(db.cards, 'clear').mockResolvedValue();
    vi.spyOn(db.reviewLog, 'clear').mockResolvedValue();
    const clearPacks = vi.spyOn(db.puzzlePacks, 'clear').mockResolvedValue();
    const clearPuzzles = vi.spyOn(db.puzzles, 'clear').mockResolvedValue();
    vi.spyOn(db.repertoires, 'bulkPut').mockResolvedValue('x');
    vi.spyOn(db.nodes, 'bulkPut').mockResolvedValue('x');
    vi.spyOn(db.cards, 'bulkPut').mockResolvedValue('x');
    vi.spyOn(db.reviewLog, 'bulkPut').mockResolvedValue('x');
    const bulkPutPacks = vi.spyOn(db.puzzlePacks, 'bulkPut').mockResolvedValue('starter-tactics');
    const bulkPutPuzzles = vi.spyOn(db.puzzles, 'bulkPut').mockResolvedValue('starter-tactics-p1');

    await importBackupJson(json);
    expect(clearPacks).toHaveBeenCalledTimes(1);
    expect(clearPuzzles).toHaveBeenCalledTimes(1);
    expect(bulkPutPacks).toHaveBeenCalledWith([pack]);
    expect(bulkPutPuzzles).toHaveBeenCalledWith([puzzle]);
  });
});
