import { Chess } from 'chess.js';
import type { CardKind } from '../validation/schemas';

export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

/**
 * Normalizes a FEN to "<placement> <side> <castling> <legal_ep>".
 * Drops halfmove clock and fullmove number, and clears en passant square
 * unless a legal en passant capture actually exists in the position.
 */
export function positionKey(fen: string): string {
  const parts = fen.trim().split(/\s+/);
  if (parts.length < 4) {
    throw new Error(`Invalid FEN: "${fen}"`);
  }
  const [placement, side, castling, rawEp] = parts;
  let ep = '-';

  if (rawEp && rawEp !== '-') {
    const chess = new Chess(fen);
    const hasLegalEp = chess.moves({ verbose: true }).some((m) => m.flags.includes('e'));
    if (hasLegalEp) {
      ep = rawEp;
    }
  }

  return `${placement} ${side} ${castling} ${ep}`;
}

export const START_POSITION_KEY = positionKey(START_FEN);

/** Converts a normalized positionKey back to a valid 6-field FEN for chess.js / Chessground. */
export function positionKeyToFen(key: string): string {
  return `${key} 0 1`;
}

export function makeCardKey(
  cardKind: CardKind,
  beforePositionKey: string,
  expectedUci: string,
): string {
  return `${cardKind}:${beforePositionKey}:${expectedUci}`;
}
