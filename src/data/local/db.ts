import Dexie, { type Table } from 'dexie';
import type {
  Arrow,
  BackupPayload,
  BoardColor,
  CardRecord,
  Exercise,
  Highlight,
  MistakeMeta,
  PuzzlePack,
  PuzzleRecord,
  PuzzleStatus,
  Repertoire,
  RepertoireNode,
  ReviewEvent,
  ReviewRating,
} from '../../core/validation/schemas';
import {
  ArrowSchema,
  BackupPayloadSchema,
  ExerciseSchema,
  HighlightSchema,
  RepertoireNodeSchema,
} from '../../core/validation/schemas';
import {
  MAX_BACKUP_BYTES,
  readResponseTextWithLimit,
  safeJsonParse,
} from '../../core/validation/security';
import {
  makePuzzleCardKey,
  validateAndNormalizePuzzlePack,
} from '../../core/puzzles/puzzlePack';
import {
  detectRepertoireConflicts,
  importPgnToNodes,
  pruneConflictingMoves,
  type RepertoireConflict,
} from '../../core/chess/pgnImport';
import { makeCardKey } from '../../core/chess/positionKey';
import { createNewCard, scheduleReview } from '../../core/scheduler/fsrs';
import { STARTER_COURSES } from '../seed/starters';
import type { CatalogOpening } from '../catalog/types';

export interface MetaEntry {
  key: string;
  value: string;
}

class ChessLabDB extends Dexie {
  repertoires!: Table<Repertoire, string>;
  nodes!: Table<RepertoireNode, string>;
  cards!: Table<CardRecord, string>;
  reviewLog!: Table<ReviewEvent, string>;
  meta!: Table<MetaEntry, string>;
  puzzlePacks!: Table<PuzzlePack, string>;
  puzzles!: Table<PuzzleRecord, string>;

  constructor() {
    super('chess-lab-v1');
    this.version(1).stores({
      repertoires: 'id, color, updatedAt',
      nodes: 'id, repertoireId, parentId, parentPositionKey, positionKey',
      cards: 'cardKey, cardKind, positionKey, due',
      reviewLog: 'id, cardKey, reviewedAt',
      meta: 'key',
    });
    this.version(2).stores({
      puzzlePacks: 'id, source, updatedAt',
      puzzles: 'id, packId, [packId+chapter], [packId+number], positionKey',
    });
    this.version(3).stores({
      puzzles: 'id, packId, [packId+chapter], [packId+difficulty], [packId+number], positionKey',
    });
  }
}

export const db = new ChessLabDB();

export async function getMeta<T = string>(key: string): Promise<T | undefined> {
  const entry = await db.meta.get(key);
  if (!entry) return undefined;
  if (
    entry.value.startsWith('{') ||
    entry.value.startsWith('[') ||
    entry.value === 'true' ||
    entry.value === 'false' ||
    entry.value === 'null'
  ) {
    try {
      return JSON.parse(entry.value) as T;
    } catch {
      return entry.value as unknown as T;
    }
  }
  return entry.value as unknown as T;
}

export async function setMeta<T = string>(key: string, value: T): Promise<void> {
  const serialized = typeof value === 'string' ? value : JSON.stringify(value);
  await db.meta.put({ key, value: serialized });
}

function todayDateKey(date: Date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

async function updateDailyStreak(now: Date): Promise<void> {
  const today = todayDateKey(now);
  const lastDate = (await db.meta.get('lastStudyDate'))?.value;
  const currentStreak = Number((await db.meta.get('streak'))?.value ?? '0');

  if (lastDate !== today) {
    const yesterday = new Date(now);
    yesterday.setUTCDate(yesterday.getUTCDate() - 1);
    const nextStreak = lastDate === todayDateKey(yesterday) ? currentStreak + 1 : 1;
    await db.meta.bulkPut([
      { key: 'lastStudyDate', value: today },
      { key: 'streak', value: String(nextStreak) },
    ]);
  }
}

export interface ImportRepertoireOutput {
  repertoire: Repertoire;
  nodeCount: number;
  newCardCount: number;
  conflicts: RepertoireConflict[];
  warnings: string[];
}

export async function importRepertoireFromPgn(params: {
  id?: string;
  title: string;
  color: BoardColor;
  pgn: string;
  description?: string;
  source?: 'bundled' | 'imported' | 'custom';
  exercisesBySanPly?: Record<string, RepertoireNode['exercise']>;
}): Promise<ImportRepertoireOutput> {
  const now = new Date();
  const iso = now.toISOString();
  const id = params.id ?? `rep-${crypto.randomUUID().slice(0, 8)}`;

  const parsed = importPgnToNodes(params.pgn, id, params.color);
  if (parsed.nodes.length === 0) {
    throw new Error('No valid moves found in PGN.');
  }

  const enrichedNodes = parsed.nodes.map((n) => {
    const ex = params.exercisesBySanPly?.[`${n.san}:${n.ply}`];
    return RepertoireNodeSchema.parse(ex ? { ...n, exercise: ex } : n);
  });

  const repertoire: Repertoire = {
    id,
    title:
      params.title.trim() ||
      parsed.headers.StudyName?.trim() ||
      parsed.headers.Event?.trim() ||
      'Untitled Opening',
    color: params.color,
    description: params.description?.trim() ?? '',
    source: params.source ?? 'imported',
    createdAt: iso,
    updatedAt: iso,
  };

  let newCardCount = 0;

  await db.transaction('rw', [db.repertoires, db.nodes, db.cards], async () => {
    const existing = await db.repertoires.get(id);
    if (existing) {
      repertoire.createdAt = existing.createdAt;
    }
    await db.repertoires.put(repertoire);
    await db.nodes.where('repertoireId').equals(id).delete();
    await db.nodes.bulkPut(enrichedNodes);

    const existingKeys = new Set(await db.cards.toCollection().primaryKeys());
    const cardsToAdd: CardRecord[] = [];
    const seenNew = new Set<string>();

    for (const node of enrichedNodes) {
      if (!node.isUserMove) continue;
      const key = makeCardKey('opening', node.parentPositionKey, node.uci);
      if (existingKeys.has(key) || seenNew.has(key)) continue;
      seenNew.add(key);
      cardsToAdd.push(createNewCard('opening', node.parentPositionKey, node.uci, [node.uci], now));
    }

    if (cardsToAdd.length > 0) {
      await db.cards.bulkPut(cardsToAdd);
      newCardCount = cardsToAdd.length;
    }
  });

  return {
    repertoire,
    nodeCount: enrichedNodes.length,
    newCardCount,
    conflicts: parsed.conflicts,
    warnings: parsed.warnings,
  };
}

export async function addCatalogOpeningToRepertoire(
  opening: CatalogOpening,
): Promise<ImportRepertoireOutput> {
  const existing = await db.repertoires.get(opening.id);
  if (existing) {
    const nodeCount = await db.nodes.where('repertoireId').equals(opening.id).count();
    return {
      repertoire: existing,
      nodeCount,
      newCardCount: 0,
      conflicts: [],
      warnings: [],
    };
  }

  return importRepertoireFromPgn({
    id: opening.id,
    title: opening.title,
    color: opening.color,
    pgn: opening.pgn,
    description: opening.description,
    source: 'bundled',
    exercisesBySanPly: opening.exercisesBySanPly,
  });
}

export async function syncCatalogOpeningInRepertoire(
  opening: CatalogOpening,
): Promise<ImportRepertoireOutput> {
  return importRepertoireFromPgn({
    id: opening.id,
    title: opening.title,
    color: opening.color,
    pgn: opening.pgn,
    description: opening.description,
    source: 'bundled',
    exercisesBySanPly: opening.exercisesBySanPly,
  });
}

export async function addCatalogOpeningsToRepertoire(
  openings: CatalogOpening[],
): Promise<{ added: ImportRepertoireOutput[]; skippedCount: number }> {
  const existingKeys = new Set(await db.repertoires.toCollection().primaryKeys());
  const added: ImportRepertoireOutput[] = [];
  let skippedCount = 0;

  for (const opening of openings) {
    if (existingKeys.has(opening.id)) {
      skippedCount += 1;
      continue;
    }
    const result = await addCatalogOpeningToRepertoire(opening);
    existingKeys.add(opening.id);
    added.push(result);
  }

  return { added, skippedCount };
}

let seedPromise: Promise<void> | null = null;

export function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = (async () => {
      try {
        const alreadySeeded = await getMeta<boolean>('seeded');
        if (alreadySeeded) return;

        const count = await db.repertoires.count();
        if (count > 0) {
          await setMeta('seeded', true);
          return;
        }

        for (const course of STARTER_COURSES) {
          await addCatalogOpeningToRepertoire(course);
        }
        await setMeta('seeded', true);
      } finally {
        seedPromise = null;
      }
    })();
  }
  return seedPromise;
}

export async function recordCardReview(
  cardKey: string,
  rating: ReviewRating,
  durationMs: number,
): Promise<CardRecord | null> {
  const now = new Date();
  const iso = now.toISOString();

  return db.transaction('rw', [db.cards, db.reviewLog, db.meta], async () => {
    const existing = await db.cards.get(cardKey);
    if (!existing) return null;

    const updated = scheduleReview(existing, rating, now);
    const event: ReviewEvent = {
      id: crypto.randomUUID(),
      cardKey,
      cardKind: existing.cardKind,
      rating,
      reviewedAt: iso,
      durationMs: Math.max(0, Math.round(durationMs)),
    };

    await db.reviewLog.add(event);
    await db.cards.put(updated);
    await updateDailyStreak(now);

    return updated;
  });
}

export async function updateNodeContent(
  nodeId: string,
  patch: {
    comment?: string;
    arrows?: Arrow[];
    highlights?: Highlight[];
    exercise?: Exercise;
  },
): Promise<void> {
  const updates: Partial<RepertoireNode> = {};

  if ('comment' in patch) {
    updates.comment = patch.comment?.trim() ? patch.comment.trim() : undefined;
  }

  if (patch.arrows !== undefined) {
    const validArrows = patch.arrows.map((a) => ArrowSchema.parse(a));
    updates.arrows = validArrows.length > 0 ? validArrows : undefined;
  }

  if (patch.highlights !== undefined) {
    const validHighlights = patch.highlights.map((h) => HighlightSchema.parse(h));
    updates.highlights = validHighlights.length > 0 ? validHighlights : undefined;
  }

  if ('exercise' in patch) {
    updates.exercise =
      patch.exercise !== undefined ? ExerciseSchema.parse(patch.exercise) : undefined;
  }

  if (Object.keys(updates).length > 0) {
    await db.nodes.update(nodeId, updates);
  }
}

export async function resolveRepertoireConflictsInDb(
  repertoireId: string,
  keepUciByPositionKey: Record<string, string>,
): Promise<{ removedNodeCount: number; remainingConflicts: RepertoireConflict[] }> {
  return db.transaction('rw', [db.nodes, db.cards], async () => {
    const repNodes = await db.nodes.where('repertoireId').equals(repertoireId).toArray();
    const keptNodes = pruneConflictingMoves(repNodes, keepUciByPositionKey);
    const keptIds = new Set(keptNodes.map((n) => n.id));
    const removedNodes = repNodes.filter((n) => !keptIds.has(n.id));

    if (removedNodes.length > 0) {
      await db.nodes.bulkDelete(removedNodes.map((n) => n.id));

      const candidateCardKeys = new Set(
        removedNodes
          .filter((n) => n.isUserMove)
          .map((n) => makeCardKey('opening', n.parentPositionKey, n.uci)),
      );

      if (candidateCardKeys.size > 0) {
        const remainingNodes = await db.nodes.toArray();
        const referencedCardKeys = new Set(
          remainingNodes
            .filter((n) => n.isUserMove)
            .map((n) => makeCardKey('opening', n.parentPositionKey, n.uci)),
        );
        const orphanCardKeys = Array.from(candidateCardKeys).filter(
          (key) => !referencedCardKeys.has(key),
        );
        if (orphanCardKeys.length > 0) {
          await db.cards.bulkDelete(orphanCardKeys);
        }
      }
    }

    return {
      removedNodeCount: removedNodes.length,
      remainingConflicts: detectRepertoireConflicts(keptNodes),
    };
  });
}

export async function upsertMistakeCards(
  items: {
    positionKey: string;
    expectedUci: string;
    acceptedUcis: string[];
    sourceMeta: MistakeMeta;
  }[],
): Promise<number> {
  if (items.length === 0) return 0;
  const now = new Date();
  let added = 0;

  await db.transaction('rw', [db.cards], async () => {
    const existingList = await db.cards.toArray();
    const existingByKey = new Map(existingList.map((c) => [c.cardKey, c]));
    const toPut: CardRecord[] = [];
    const seen = new Set<string>();

    for (const item of items) {
      const key = makeCardKey('mistake', item.positionKey, item.expectedUci);
      if (seen.has(key)) continue;
      seen.add(key);

      const existing = existingByKey.get(key);
      if (existing) {
        // Refresh metadata on re-scan (also heals cards whose sourceMeta was dropped before fix)
        toPut.push({ ...existing, sourceMeta: item.sourceMeta });
        continue;
      }

      const card = createNewCard(
        'mistake',
        item.positionKey,
        item.expectedUci,
        item.acceptedUcis,
        now,
      );
      toPut.push({ ...card, sourceMeta: item.sourceMeta });
      added += 1;
    }

    if (toPut.length > 0) {
      await db.cards.bulkPut(toPut);
    }
  });

  return added;
}

export async function deleteCard(cardKey: string): Promise<void> {
  await db.cards.delete(cardKey);
}

export async function deleteRepertoire(repertoireId: string): Promise<void> {
  await db.transaction('rw', [db.repertoires, db.nodes], async () => {
    await db.nodes.where('repertoireId').equals(repertoireId).delete();
    await db.repertoires.delete(repertoireId);
  });
}

export interface ImportPuzzlePackOutput {
  pack: PuzzlePack;
  puzzleCount: number;
}

export async function importPuzzlePackJson(
  rawJson: string,
  source: 'bundled' | 'imported' = 'imported',
): Promise<ImportPuzzlePackOutput> {
  if (new TextEncoder().encode(rawJson).byteLength > MAX_BACKUP_BYTES) {
    throw new Error(
      `Puzzle pack file exceeds maximum allowed size (${MAX_BACKUP_BYTES / (1024 * 1024)} MB).`,
    );
  }

  const raw = safeJsonParse(rawJson);
  const normalized = validateAndNormalizePuzzlePack(raw, { source });
  if (!normalized.ok) {
    const detail = normalized.errors
      .slice(0, 3)
      .map((e) => (e.puzzleNumber > 0 ? `#${e.puzzleNumber}: ${e.reason}` : e.reason))
      .join('; ');
    throw new Error(detail || 'Invalid puzzle pack.');
  }

  let savedPack = normalized.pack;
  await db.transaction('rw', [db.puzzlePacks, db.puzzles], async () => {
    const existing = await db.puzzlePacks.get(normalized.pack.id);
    const prevById = new Map<
      string,
      Pick<PuzzleRecord, 'status' | 'lastAttemptedAt'>
    >();
    if (existing) {
      savedPack = { ...normalized.pack, createdAt: existing.createdAt };
      const existingPuzzles = await db.puzzles
        .where('packId')
        .equals(savedPack.id)
        .toArray();
      for (const p of existingPuzzles) {
        if (p.status !== 'unsolved' || p.lastAttemptedAt) {
          prevById.set(p.id, { status: p.status, lastAttemptedAt: p.lastAttemptedAt });
        }
      }
    }
    const mergedPuzzles =
      prevById.size > 0
        ? normalized.puzzles.map((p) => {
            const prev = prevById.get(p.id);
            return prev ? { ...p, ...prev } : p;
          })
        : normalized.puzzles;
    await db.puzzlePacks.put(savedPack);
    await db.puzzles.where('packId').equals(savedPack.id).delete();
    await db.puzzles.bulkPut(mergedPuzzles);
  });

  return {
    pack: savedPack,
    puzzleCount: normalized.puzzles.length,
  };
}

let starterPuzzlesSeedPromise: Promise<void> | null = null;

async function seedBundledPuzzlePack(metaKey: string, url: string): Promise<void> {
  const seededFlag = await db.meta.get(metaKey);
  if (seededFlag?.value === '1') return;

  const res = await fetch(url);
  if (!res.ok) return;

  const rawJson = await readResponseTextWithLimit(res, MAX_BACKUP_BYTES);
  await importPuzzlePackJson(rawJson, 'bundled');
  await setMeta(metaKey, '1');
}

export function ensureStarterPuzzlesSeeded(): Promise<void> {
  if (!starterPuzzlesSeedPromise) {
    starterPuzzlesSeedPromise = (async () => {
      try {
        if (typeof fetch !== 'function') return;
        await seedBundledPuzzlePack('starterPuzzlesSeeded_v2', '/puzzles/starter-tactics.json');
        await seedBundledPuzzlePack('polgar5334Seeded_v2', '/puzzles/5334.json');
      } catch {
        // Gracefully no-op offline or if bundled puzzle packs are unavailable.
      } finally {
        starterPuzzlesSeedPromise = null;
      }
    })();
  }
  return starterPuzzlesSeedPromise;
}

export async function deletePuzzlePack(packId: string): Promise<void> {
  await db.transaction('rw', [db.puzzlePacks, db.puzzles], async () => {
    await db.puzzles.where('packId').equals(packId).delete();
    await db.puzzlePacks.delete(packId);
  });
}

export async function recordPuzzleOutcome(
  puzzle: Pick<PuzzleRecord, 'id' | 'positionKey' | 'solutionUcis' | 'altUcisByPly'>,
  outcome: {
    solvedCleanly: boolean;
    rating: ReviewRating;
    durationMs: number;
  },
): Promise<CardRecord> {
  const now = new Date();
  const iso = now.toISOString();
  const status: PuzzleStatus = outcome.solvedCleanly ? 'solved' : 'failed';
  const cardKey = makePuzzleCardKey(puzzle);
  const firstUci = puzzle.solutionUcis[0];
  const acceptedUcis = Array.from(new Set([firstUci, ...(puzzle.altUcisByPly?.['0'] ?? [])]));

  return db.transaction('rw', [db.puzzles, db.cards, db.reviewLog, db.meta], async () => {
    await db.puzzles.update(puzzle.id, {
      status,
      lastAttemptedAt: iso,
    });

    const existing = await db.cards.get(cardKey);
    const card =
      existing ?? createNewCard('puzzle', puzzle.positionKey, firstUci, acceptedUcis, now);
    const updated = scheduleReview(card, outcome.rating, now);

    const event: ReviewEvent = {
      id: crypto.randomUUID(),
      cardKey,
      cardKind: 'puzzle',
      rating: outcome.rating,
      reviewedAt: iso,
      durationMs: Math.max(0, Math.round(outcome.durationMs)),
    };

    await db.reviewLog.add(event);
    await db.cards.put(updated);
    await updateDailyStreak(now);

    return updated;
  });
}

export async function exportBackupJson(): Promise<string> {
  const [repertoires, nodes, cards, reviewLog, puzzlePacks, puzzles] = await Promise.all([
    db.repertoires.toArray(),
    db.nodes.toArray(),
    db.cards.toArray(),
    db.reviewLog.toArray(),
    db.puzzlePacks.toArray(),
    db.puzzles.toArray(),
  ]);

  const payload: BackupPayload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    repertoires,
    nodes,
    cards,
    reviewLog,
    puzzlePacks,
    puzzles,
  };

  return JSON.stringify(payload, null, 2);
}

export async function importBackupJson(rawJson: string): Promise<void> {
  if (new TextEncoder().encode(rawJson).byteLength > MAX_BACKUP_BYTES) {
    throw new Error(`Backup file exceeds maximum allowed size (${MAX_BACKUP_BYTES / (1024 * 1024)} MB).`);
  }
  const parsed = BackupPayloadSchema.parse(safeJsonParse(rawJson));
  await db.transaction(
    'rw',
    [db.repertoires, db.nodes, db.cards, db.reviewLog, db.puzzlePacks, db.puzzles],
    async () => {
      await db.repertoires.clear();
      await db.nodes.clear();
      await db.cards.clear();
      await db.reviewLog.clear();
      await db.puzzlePacks.clear();
      await db.puzzles.clear();
      await db.repertoires.bulkPut(parsed.repertoires);
      await db.nodes.bulkPut(parsed.nodes);
      await db.cards.bulkPut(parsed.cards);
      await db.reviewLog.bulkPut(parsed.reviewLog);
      await db.puzzlePacks.bulkPut(parsed.puzzlePacks);
      await db.puzzles.bulkPut(parsed.puzzles);
    },
  );
}
