import { Chess } from 'chess.js';
import { makeCardKey, positionKey } from '../chess/positionKey';
import {
  PuzzlePackFileSchema,
  PuzzlePackSchema,
  PuzzleRecordSchema,
  type PuzzlePack,
  type PuzzleRecord,
} from '../validation/schemas';

export interface PuzzleValidationError {
  puzzleNumber: number;
  pageRef?: string;
  reason: string;
}

export interface ValidatePuzzlePackOptions {
  source?: 'bundled' | 'imported';
  packId?: string;
  now?: Date;
}

export type ValidatePuzzlePackResult =
  | {
      ok: true;
      pack: PuzzlePack;
      puzzles: PuzzleRecord[];
      errors: [];
    }
  | {
      ok: false;
      errors: PuzzleValidationError[];
    };

function slugifyId(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function tryMoveUci(fen: string, uci: string): string | null {
  const normalized = uci.trim().toLowerCase();
  const from = normalized.slice(0, 2);
  const to = normalized.slice(2, 4);
  const promotion = normalized.slice(4, 5) || undefined;
  const chess = new Chess(fen);
  try {
    const mv = chess.move({ from, to, promotion });
    if (!mv) return null;
    return `${mv.from}${mv.to}${mv.promotion ?? ''}`;
  } catch {
    return null;
  }
}

function tryMoveSan(fen: string, san: string): string | null {
  const chess = new Chess(fen);
  try {
    const mv = chess.move(san);
    if (!mv) return null;
    return `${mv.from}${mv.to}${mv.promotion ?? ''}`;
  } catch {
    return null;
  }
}

function extractRawPuzzleMeta(
  raw: unknown,
  idx: number,
): { puzzleNumber: number; pageRef?: string } {
  if (raw && typeof raw === 'object' && 'puzzles' in raw) {
    const list = (raw as { puzzles?: unknown }).puzzles;
    if (Array.isArray(list)) {
      const item = list[idx];
      if (item && typeof item === 'object') {
        const rec = item as Record<string, unknown>;
        const puzzleNumber =
          typeof rec.number === 'number' && Number.isInteger(rec.number) && rec.number > 0
            ? rec.number
            : idx + 1;
        const pageRef = typeof rec.pageRef === 'string' && rec.pageRef ? rec.pageRef : undefined;
        return { puzzleNumber, pageRef };
      }
    }
  }
  return { puzzleNumber: idx + 1 };
}

/**
 * Validates and normalizes a puzzle pack JSON payload against the schema and chess.js rules,
 * walking the main solution line and validating even-ply alternate moves.
 */
export function validateAndNormalizePuzzlePack(
  raw: unknown,
  opts: ValidatePuzzlePackOptions = {},
): ValidatePuzzlePackResult {
  const parsed = PuzzlePackFileSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: PuzzleValidationError[] = parsed.error.issues.map((issue) => {
      if (issue.path[0] === 'puzzles' && typeof issue.path[1] === 'number') {
        const meta = extractRawPuzzleMeta(raw, issue.path[1]);
        const subPath = issue.path.slice(2).join('.');
        return {
          puzzleNumber: meta.puzzleNumber,
          pageRef: meta.pageRef,
          reason: subPath ? `${subPath}: ${issue.message}` : issue.message,
        };
      }
      const fieldPath = issue.path.join('.');
      return {
        puzzleNumber: 0,
        reason: fieldPath ? `${fieldPath}: ${issue.message}` : issue.message,
      };
    });
    return { ok: false, errors };
  }

  const file = parsed.data;
  const nowIso = (opts.now ?? new Date()).toISOString();
  const packId = opts.packId ?? file.id ?? (slugifyId(file.title) || 'puzzle-pack');
  const source = opts.source ?? 'imported';

  const errors: PuzzleValidationError[] = [];
  const puzzles: PuzzleRecord[] = [];
  const seenChapters = new Set<string>(file.chapters ?? []);
  const seenIds = new Set<string>();

  for (let i = 0; i < file.puzzles.length; i++) {
    const rawPuzzle = file.puzzles[i];
    const puzzleNumber = rawPuzzle.number ?? i + 1;
    const pageRef = rawPuzzle.pageRef;

    let chess: Chess;
    let posKey: string;
    try {
      chess = new Chess(rawPuzzle.fen);
      posKey = positionKey(rawPuzzle.fen);
    } catch (err) {
      errors.push({
        puzzleNumber,
        pageRef,
        reason: err instanceof Error ? `Invalid FEN: ${err.message}` : 'Invalid FEN.',
      });
      continue;
    }

    const sideToMove = chess.turn();
    const solutionUcis: string[] = [];
    const solutionSans: string[] = [];
    const altUcisByPly: Record<string, string[]> = {};
    let puzzleFailed = false;

    for (let ply = 0; ply < rawPuzzle.moves.length; ply++) {
      const moveSpec = rawPuzzle.moves[ply];
      const currentFen = chess.fen();

      let mainMove;
      try {
        mainMove = chess.move(moveSpec.san);
      } catch {
        mainMove = null;
      }

      if (!mainMove) {
        errors.push({
          puzzleNumber,
          pageRef,
          reason: `Illegal SAN move "${moveSpec.san}" at ply ${ply + 1}.`,
        });
        puzzleFailed = true;
        break;
      }

      const mainUci = `${mainMove.from}${mainMove.to}${mainMove.promotion ?? ''}`;
      if (moveSpec.uci && moveSpec.uci !== mainUci) {
        errors.push({
          puzzleNumber,
          pageRef,
          reason: `Move UCI "${moveSpec.uci}" does not match SAN "${moveSpec.san}" (${mainUci}) at ply ${ply + 1}.`,
        });
        puzzleFailed = true;
        break;
      }

      // Even plies (0, 2, 4...) belong to the solver; validate alternate winning moves.
      if (ply % 2 === 0) {
        const plyAlts = new Set<string>();

        for (const altUci of moveSpec.altUcis ?? []) {
          const validAlt = tryMoveUci(currentFen, altUci);
          if (!validAlt) {
            errors.push({
              puzzleNumber,
              pageRef,
              reason: `Illegal alternate UCI move "${altUci}" at ply ${ply + 1}.`,
            });
            puzzleFailed = true;
            break;
          }
          if (validAlt !== mainUci) plyAlts.add(validAlt);
        }
        if (puzzleFailed) break;

        for (const altSan of moveSpec.altSans ?? []) {
          const validAlt = tryMoveSan(currentFen, altSan);
          if (!validAlt) {
            errors.push({
              puzzleNumber,
              pageRef,
              reason: `Illegal alternate SAN move "${altSan}" at ply ${ply + 1}.`,
            });
            puzzleFailed = true;
            break;
          }
          if (validAlt !== mainUci) plyAlts.add(validAlt);
        }
        if (puzzleFailed) break;

        if (plyAlts.size > 0) {
          altUcisByPly[String(ply)] = Array.from(plyAlts);
        }
      }

      solutionUcis.push(mainUci);
      solutionSans.push(mainMove.san);
    }

    if (puzzleFailed) continue;

    const chapter = rawPuzzle.chapter ?? 'General';
    seenChapters.add(chapter);

    let puzzleId = rawPuzzle.id ?? `${packId}-p${puzzleNumber}`;
    if (seenIds.has(puzzleId)) {
      puzzleId = `${puzzleId}-${i + 1}`;
    }
    seenIds.add(puzzleId);

    const recordCandidate = {
      id: puzzleId,
      packId,
      number: puzzleNumber,
      chapter,
      difficulty: rawPuzzle.difficulty,
      fen: rawPuzzle.fen,
      positionKey: posKey,
      sideToMove,
      prompt: rawPuzzle.prompt ?? (sideToMove === 'w' ? 'White to move' : 'Black to move'),
      solutionUcis,
      solutionSans,
      altUcisByPly: Object.keys(altUcisByPly).length > 0 ? altUcisByPly : undefined,
      explanation: rawPuzzle.explanation,
      themes: rawPuzzle.themes,
      pageRef,
      status: 'unsolved' as const,
    };

    const validatedRecord = PuzzleRecordSchema.safeParse(recordCandidate);
    if (!validatedRecord.success) {
      errors.push({
        puzzleNumber,
        pageRef,
        reason: validatedRecord.error.issues[0]?.message ?? 'Invalid normalized puzzle record.',
      });
      continue;
    }

    puzzles.push(validatedRecord.data);
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  const packResult = PuzzlePackSchema.safeParse({
    id: packId,
    title: file.title,
    author: file.author,
    description: file.description,
    source,
    puzzleCount: puzzles.length,
    chapters: Array.from(seenChapters),
    createdAt: nowIso,
    updatedAt: nowIso,
  });

  if (!packResult.success) {
    return {
      ok: false,
      errors: packResult.error.issues.map((issue) => ({
        puzzleNumber: 0,
        reason: issue.message,
      })),
    };
  }

  return {
    ok: true,
    pack: packResult.data,
    puzzles,
    errors: [],
  };
}

/** Builds the canonical FSRS cardKey for a puzzle's first solution move. */
export function makePuzzleCardKey(
  puzzle: Pick<PuzzleRecord, 'positionKey' | 'solutionUcis'>,
): string {
  const firstUci = puzzle.solutionUcis[0];
  if (!firstUci) {
    throw new Error('Puzzle must have at least one solution move.');
  }
  return makeCardKey('puzzle', puzzle.positionKey, firstUci);
}
