import { Chess } from 'chess.js';
import type { EngineEvaluator } from '../engine/stockfishWorker';
import type { PuzzleRecord } from '../validation/schemas';

export type PuzzleMoveOutcome =
  | 'solved'
  | 'advance'
  | 'book-alternate-solved'
  | 'non-book';

export interface EngineAlternateOptions {
  depth?: number;
  multiPv?: number;
  thresholdCp?: number;
}

export interface EngineAlternateResult {
  accepted: boolean;
  bookScoreCp: number;
  playedScoreCp: number;
  deltaCp: number;
  reason: 'forced-mate' | 'within-threshold' | 'worse-than-book' | 'eval-unavailable';
}

const FORCED_MATE_CP = 9000;
const DEFAULT_DEPTH = 12;
const DEFAULT_MULTI_PV = 4;
const DEFAULT_THRESHOLD_CP = 50;

/**
 * Evaluates a user's move at `plyIndex` against the puzzle's main line and book alternates.
 */
export function evaluatePuzzleMove(
  puzzle: Pick<PuzzleRecord, 'solutionUcis' | 'altUcisByPly'>,
  plyIndex: number,
  playedUci: string,
): PuzzleMoveOutcome {
  if (plyIndex < 0 || plyIndex >= puzzle.solutionUcis.length) {
    return 'non-book';
  }

  const move = playedUci.trim().toLowerCase();
  const expected = puzzle.solutionUcis[plyIndex];
  if (move === expected) {
    return plyIndex >= puzzle.solutionUcis.length - 1 ? 'solved' : 'advance';
  }

  const alts = puzzle.altUcisByPly?.[String(plyIndex)];
  if (alts && alts.includes(move)) {
    return 'book-alternate-solved';
  }

  return 'non-book';
}

async function evaluateAfterMove(
  engine: EngineEvaluator,
  fen: string,
  uci: string,
  depth: number,
): Promise<number | null> {
  const normalized = uci.trim().toLowerCase();
  const from = normalized.slice(0, 2);
  const to = normalized.slice(2, 4);
  const promotion = normalized.slice(4, 5) || undefined;

  let chess: Chess;
  try {
    chess = new Chess(fen);
    const mv = chess.move({ from, to, promotion });
    if (!mv) return null;
  } catch {
    return null;
  }

  if (chess.isCheckmate()) return 10000;
  if (chess.isStalemate() || chess.isDraw()) return 0;

  const afterLines = await engine.evaluate(chess.fen(), { depth, multiPv: 1 });
  if (afterLines.length === 0) return null;

  // Opponent's score negated equals the mover's score after playing `uci`.
  return -afterLines[0].scoreCp;
}

function classifyScores(
  bookScoreCp: number,
  playedScoreCp: number,
  thresholdCp: number,
): EngineAlternateResult {
  const deltaCp = bookScoreCp - playedScoreCp;
  if (playedScoreCp >= FORCED_MATE_CP) {
    return {
      accepted: true,
      bookScoreCp,
      playedScoreCp,
      deltaCp,
      reason: 'forced-mate',
    };
  }
  if (deltaCp <= thresholdCp) {
    return {
      accepted: true,
      bookScoreCp,
      playedScoreCp,
      deltaCp,
      reason: 'within-threshold',
    };
  }
  return {
    accepted: false,
    bookScoreCp,
    playedScoreCp,
    deltaCp,
    reason: 'worse-than-book',
  };
}

/**
 * Checks whether a non-book move is an engine-acceptable alternate (forced mate or within thresholdCp
 * of the book move), querying MultiPV=4 depth=12 and falling back to post-move comparisons if missing.
 */
export async function checkAlternateMoveWithEngine(
  engine: EngineEvaluator,
  fen: string,
  bookUci: string,
  playedUci: string,
  opts: EngineAlternateOptions = {},
): Promise<EngineAlternateResult> {
  const depth = opts.depth ?? DEFAULT_DEPTH;
  const multiPv = opts.multiPv ?? DEFAULT_MULTI_PV;
  const thresholdCp = opts.thresholdCp ?? DEFAULT_THRESHOLD_CP;

  const normalizedBook = bookUci.trim().toLowerCase();
  const normalizedPlayed = playedUci.trim().toLowerCase();

  const lines = await engine.evaluate(fen, { depth, multiPv });
  const bookLine = lines.find((l) => l.bestMoveUci === normalizedBook);
  const playedLine = lines.find((l) => l.bestMoveUci === normalizedPlayed);

  if (bookLine && playedLine) {
    return classifyScores(bookLine.scoreCp, playedLine.scoreCp, thresholdCp);
  }

  const postBookCp = await evaluateAfterMove(engine, fen, normalizedBook, depth);
  const postPlayedCp = await evaluateAfterMove(engine, fen, normalizedPlayed, depth);

  if (postBookCp === null || postPlayedCp === null) {
    return {
      accepted: false,
      bookScoreCp: postBookCp ?? 0,
      playedScoreCp: postPlayedCp ?? 0,
      deltaCp: 0,
      reason: 'eval-unavailable',
    };
  }

  return classifyScores(postBookCp, postPlayedCp, thresholdCp);
}
