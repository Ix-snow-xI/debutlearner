import { describe, expect, it } from 'vitest';
import { importPgnToNodes } from '../../src/core/chess/pgnImport';
import { findFirstBookDeviation } from '../../src/core/games/bookDeviation';
import {
  parseUciInfoLine,
  scanGameForBlunders,
  type EngineEvaluator,
} from '../../src/core/engine/stockfishWorker';
import { createPastedGame } from '../../src/core/games/gameFetcher';

describe('findFirstBookDeviation', () => {
  const { nodes } = importPgnToNodes('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4', 'spanish', 'w');

  it('detects the first move where the user leaves their repertoire', () => {
    const gamePgn = '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. d3';
    const dev = findFirstBookDeviation(gamePgn, 'w', nodes);

    expect(dev).not.toBeNull();
    expect(dev?.moveNumber).toBe(3);
    expect(dev?.playedSan).toBe('Bc4');
    expect(dev?.expectedSan).toBe('Bb5');
  });

  it('returns null when the user stays in book', () => {
    const gamePgn = '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6';
    expect(findFirstBookDeviation(gamePgn, 'w', nodes)).toBeNull();
  });

  it('does not flag Move 1 when the user chooses a different opening entirely', () => {
    const { nodes: alekhineNodes } = importPgnToNodes('1. e4 Nf6 2. e5 Nd5', 'alekhine', 'b');
    expect(findFirstBookDeviation('1. e4 e5 2. Nf3 Nc6', 'b', alekhineNodes)).toBeNull();
  });

  it('allows any move present across multiple repertoires at the same position', () => {
    const { nodes: italianNodes } = importPgnToNodes('1. e4 e5 2. Nf3 Nc6 3. Bc4', 'italian', 'w');
    const gamePgn = '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5';
    expect(findFirstBookDeviation(gamePgn, 'w', [...nodes, ...italianNodes])).toBeNull();
  });
});

describe('Stockfish UCI parser & blunder scanner', () => {
  it('parses cp and mate MultiPV info lines', () => {
    const cp = parseUciInfoLine(
      'info depth 12 seldepth 16 multipv 2 score cp -145 nodes 12345 pv e7e5 g1f3',
    );
    expect(cp).toEqual({
      multipv: 2,
      scoreCp: -145,
      bestMoveUci: 'e7e5',
      pvUcis: ['e7e5', 'g1f3'],
    });

    const mate = parseUciInfoLine(
      'info depth 10 multipv 1 score mate 3 pv d1h5 g7g6 h5e5',
    );
    expect(mate?.scoreCp).toBeGreaterThan(9000);
    expect(mate?.bestMoveUci).toBe('d1h5');

    const negMate = parseUciInfoLine('info depth 8 multipv 1 score mate -2 pv e1g1 d8h4');
    expect(negMate?.scoreCp).toBeLessThan(-9000);
  });

  it('ignores upperbound and lowerbound UCI info lines', () => {
    expect(
      parseUciInfoLine('info depth 12 multipv 1 score cp 150 upperbound nodes 500 pv e2e4'),
    ).toBeNull();
    expect(
      parseUciInfoLine('info depth 12 multipv 1 score cp -80 lowerbound nodes 500 pv d2d4'),
    ).toBeNull();
  });

  it('flags >=200cp drops and keeps all moves within 50cp in acceptedUcis', async () => {
    const game = createPastedGame('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6', 'w');

    // Mock engine: on move 3 (Bb5), pretend c2c3 (+260) and d2d4 (+230) were way better than Bb5 (+10)
    const mockEngine: EngineEvaluator = {
      async evaluate(fen) {
        if (fen.includes('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w')) {
          return [
            { multipv: 1, scoreCp: 260, bestMoveUci: 'c2c3' },
            { multipv: 2, scoreCp: 230, bestMoveUci: 'd2d4' },
            { multipv: 3, scoreCp: 10, bestMoveUci: 'f1b5' },
          ];
        }
        return [{ multipv: 1, scoreCp: 30, bestMoveUci: 'e1g1' }];
      },
      terminate() {},
    };

    const findings = await scanGameForBlunders(game, mockEngine, { blunderThresholdCp: 200 });
    expect(findings).toHaveLength(1);
    expect(findings[0].playedSan).toBe('Bb5');
    expect(findings[0].expectedUci).toBe('c2c3');
    expect(findings[0].acceptedUcis).toEqual(['c2c3', 'd2d4']);
    expect(findings[0].evalDropCp).toBe(250);
  });

  it('flags missed forced mate even when the played move remains >= +550cp', async () => {
    const game = createPastedGame('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. d3', 'w');

    const mockEngine: EngineEvaluator = {
      async evaluate(fen) {
        if (fen.includes('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w')) {
          return [
            { multipv: 1, scoreCp: 9980, bestMoveUci: 'f1b5', pvUcis: ['f1b5'] },
            { multipv: 2, scoreCp: 700, bestMoveUci: 'f1c4' },
          ];
        }
        return [{ multipv: 1, scoreCp: 20, bestMoveUci: 'e1g1' }];
      },
      terminate() {},
    };

    const findings = await scanGameForBlunders(game, mockEngine, { blunderThresholdCp: 200 });
    expect(findings).toHaveLength(1);
    expect(findings[0].playedSan).toBe('Bc4');
    expect(findings[0].expectedUci).toBe('f1b5');
  });

  it('throws Invalid game PGN. for empty or unparseable PGNs', async () => {
    const mockEngine: EngineEvaluator = {
      async evaluate() {
        return [];
      },
      terminate() {},
    };

    await expect(scanGameForBlunders(createPastedGame('', 'w'), mockEngine)).rejects.toThrow(
      'Invalid game PGN.',
    );
    await expect(
      scanGameForBlunders(createPastedGame('1. Zz9 ???', 'w'), mockEngine),
    ).rejects.toThrow('Invalid game PGN.');
  });

  it('flags a stalemate blunder in a winning position without falling back to best.scoreCp', async () => {
    const pgn = [
      '[FEN "7k/8/5K2/5Q2/8/8/8/8 w - - 0 1"]',
      '',
      '1. Qe5 Kg8 2. Qe6+ Kh8 3. Qf7',
    ].join('\n');
    const game = createPastedGame(pgn, 'w');

    const mockEngine: EngineEvaluator = {
      async evaluate(fen) {
        if (fen.startsWith('7k/8/4QK2/8/8/8/8/8 w')) {
          return [{ multipv: 1, scoreCp: 9990, bestMoveUci: 'e6e8', pvUcis: ['e6e8'] }];
        }
        return [];
      },
      terminate() {},
    };

    const findings = await scanGameForBlunders(game, mockEngine, { blunderThresholdCp: 200 });
    expect(findings).toHaveLength(1);
    expect(findings[0].playedSan).toBe('Qf7');
    expect(findings[0].expectedUci).toBe('e6e8');
    expect(findings[0].evalDropCp).toBe(9990);
  });

  it('scans games with a custom [FEN "..."] starting header cleanly', async () => {
    const pgn = [
      '[FEN "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3"]',
      '',
      '3. Bb5 a6 4. Ba4 Nf6 5. Nxe5 Nxe5',
    ].join('\n');
    const game = createPastedGame(pgn, 'w');

    const mockEngine: EngineEvaluator = {
      async evaluate(fen) {
        if (fen.startsWith('r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w')) {
          return [{ multipv: 1, scoreCp: 40, bestMoveUci: 'e1g1', pvUcis: ['e1g1'] }];
        }
        if (fen.startsWith('r1bqkb1r/1ppp1ppp/p1n2n2/4N3/B3P3/8/PPPP1PPP/RNBQK2R b')) {
          return [{ multipv: 1, scoreCp: 320, bestMoveUci: 'c6e5', pvUcis: ['c6e5'] }];
        }
        return [{ multipv: 1, scoreCp: 30, bestMoveUci: 'e1g1' }];
      },
      terminate() {},
    };

    const findings = await scanGameForBlunders(game, mockEngine, { blunderThresholdCp: 200 });
    expect(findings).toHaveLength(1);
    expect(findings[0].playedSan).toBe('Nxe5');
    expect(findings[0].evalDropCp).toBe(360);
  });
});
