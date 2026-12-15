import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { positionKey, makeCardKey } from '../../src/core/chess/positionKey';

describe('positionKey', () => {
  it('produces the same key for transpositions', () => {
    const lineA = new Chess();
    for (const move of ['d4', 'Nf6', 'c4', 'e6', 'Nc3']) lineA.move(move);

    const lineB = new Chess();
    for (const move of ['c4', 'e6', 'Nc3', 'Nf6', 'd4']) lineB.move(move);

    expect(positionKey(lineA.fen())).toBe(positionKey(lineB.fen()));
  });

  it('clears en passant square when no legal capture exists', () => {
    const chess = new Chess();
    chess.move('e4');
    // chess.js emits "e3" as ep target, but no black pawn can capture it
    expect(positionKey(chess.fen()).endsWith(' -')).toBe(true);
  });

  it('preserves en passant square when a legal capture exists', () => {
    const chess = new Chess();
    for (const move of ['e4', 'c5', 'e5', 'd5']) chess.move(move);
    expect(positionKey(chess.fen()).endsWith(' d6')).toBe(true);
  });

  it('clears en passant square when capturing pawn is pinned to the king', () => {
    // White king on a5, white pawn on d5, black pawn on e5 (just moved e7-e5), black rook on h5
    // Horizontal pin prevents dxe6 en passant because both pawns would leave rank 5
    const pinnedEpFen = '4k3/8/8/K2Pp2r/8/8/8/8 w - e6 0 1';
    expect(positionKey(pinnedEpFen).endsWith(' -')).toBe(true);
  });

  it('distinguishes castling rights', () => {
    const canCastle = 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1';
    const noCastle = 'r3k2r/8/8/8/8/8/8/R3K2R w - - 0 1';
    expect(positionKey(canCastle)).not.toBe(positionKey(noCastle));
  });

  it('builds deterministic card keys', () => {
    expect(makeCardKey('opening', 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -', 'e2e4'))
      .toBe('opening:rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -:e2e4');
  });
});
