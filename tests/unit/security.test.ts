import { describe, expect, it } from 'vitest';
import {
  assertSafeUciFen,
  isAllowedChessComArchiveUrl,
  isAllowedGameUrl,
  MAX_PGN_BYTES,
  MAX_PGN_NESTING_DEPTH,
  safeJsonParse,
  sanitizeGameUrl,
  validateUsername,
} from '../../src/core/validation/security';
import {
  BackupPayloadSchema,
  CardKindSchema,
  ExerciseSchema,
  PuzzlePackFileSchema,
  PuzzlePackSchema,
  PuzzleRecordSchema,
} from '../../src/core/validation/schemas';
import { importPgnToNodes } from '../../src/core/chess/pgnImport';

describe('security validators', () => {
  it('allows only https chess.com and lichess.org game URLs', () => {
    expect(isAllowedGameUrl('https://www.chess.com/game/live/123456')).toBe(true);
    expect(isAllowedGameUrl('https://chess.com/game/daily/999')).toBe(true);
    expect(isAllowedGameUrl('https://lichess.org/AbCdEfGh')).toBe(true);
    expect(isAllowedGameUrl('https://www.lichess.org/AbCdEfGh')).toBe(true);

    // XSS & protocol attacks
    expect(isAllowedGameUrl('javascript:alert(1)')).toBe(false);
    expect(isAllowedGameUrl('JAVASCRIPT:alert(1)')).toBe(false);
    expect(isAllowedGameUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isAllowedGameUrl('http://lichess.org/AbCdEfGh')).toBe(false);
    expect(isAllowedGameUrl('https://evil.example.com/lichess.org')).toBe(false);
    expect(isAllowedGameUrl('https://lichess.org.evil.com/game')).toBe(false);
    expect(isAllowedGameUrl('https://user:pass@lichess.org/AbCdEfGh')).toBe(false);

    expect(sanitizeGameUrl('javascript:alert(1)')).toBeUndefined();
    expect(sanitizeGameUrl('  https://lichess.org/AbCdEfGh  ')).toBe(
      'https://lichess.org/AbCdEfGh',
    );
  });

  it('pins Chess.com archive URLs strictly to api.chess.com player monthly archives', () => {
    expect(
      isAllowedChessComArchiveUrl('https://api.chess.com/pub/player/hikaru/games/2025/02'),
    ).toBe(true);
    expect(isAllowedChessComArchiveUrl('http://api.chess.com/pub/player/hikaru/games/2025/02')).toBe(
      false,
    );
    expect(isAllowedChessComArchiveUrl('https://evil.com/pub/player/hikaru/games/2025/02')).toBe(
      false,
    );
    expect(isAllowedChessComArchiveUrl('https://api.chess.com/pub/player/../admin')).toBe(false);
  });

  it('validates usernames strictly', () => {
    expect(validateUsername('Magnus_Carlsen-1', 'Lichess')).toBe('Magnus_Carlsen-1');
    expect(() => validateUsername('', 'Chess.com')).toThrow();
    expect(() => validateUsername('../admin', 'Chess.com')).toThrow();
    expect(() => validateUsername('user?foo=bar', 'Lichess')).toThrow();
  });

  it('rejects prototype pollution keys in safeJsonParse', () => {
    expect(safeJsonParse('{"a":1,"b":[2,3]}')).toEqual({ a: 1, b: [2, 3] });
    expect(() => safeJsonParse('{"__proto__":{"polluted":true}}')).toThrow(/Disallowed JSON key/);
    expect(() => safeJsonParse('{"constructor":{"prototype":{"x":1}}}')).toThrow(
      /Disallowed JSON key/,
    );
  });

  it('blocks UCI command injection via FEN', () => {
    const startFen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
    expect(assertSafeUciFen(startFen)).toBe(startFen);
    expect(() => assertSafeUciFen(`${startFen}\nquit`)).toThrow(/Invalid or unsafe FEN/);
    expect(() => assertSafeUciFen(`${startFen}\rsetoption name Hash value 9999`)).toThrow();
    expect(() => assertSafeUciFen('not-a-fen')).toThrow();
  });
});

describe('schema & parser integrity bounds', () => {
  it('rejects out-of-range exercise answerIndex', () => {
    expect(() =>
      ExerciseSchema.parse({
        prompt: 'Best move?',
        choices: ['e4', 'd4'],
        answerIndex: 2,
        explanation: 'Center control.',
      }),
    ).toThrow();
  });

  it('fails closed on tampered backup with disallowed gameUrl or orphan nodes', () => {
    const baseBackup = {
      version: 1 as const,
      exportedAt: '2026-01-01T00:00:00.000Z',
      repertoires: [
        {
          id: 'rep-1',
          title: 'Italian',
          color: 'w' as const,
          description: '',
          source: 'imported' as const,
          createdAt: '2026-01-01T00:00:00.000Z',
          updatedAt: '2026-01-01T00:00:00.000Z',
        },
      ],
      nodes: [],
      cards: [],
      reviewLog: [],
    };

    expect(() => BackupPayloadSchema.parse(baseBackup)).not.toThrow();

    // Disallowed XSS gameUrl
    expect(() =>
      BackupPayloadSchema.parse({
        ...baseBackup,
        cards: [
          {
            cardKey: 'mistake:pos:e2e4',
            cardKind: 'mistake',
            positionKey: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -',
            expectedUci: 'e2e4',
            acceptedUcis: ['e2e4'],
            due: '2026-01-01T00:00:00.000Z',
            stability: 1,
            difficulty: 5,
            elapsedDays: 0,
            scheduledDays: 1,
            reps: 0,
            lapses: 0,
            state: 0,
            lastReview: null,
            sourceMeta: {
              color: 'w',
              gameTitle: 'vs Evil',
              gameUrl: 'javascript:alert(1)',
              playedSan: 'h3',
              bestSan: 'e4',
              evalDropCp: 200,
              kind: 'blunder',
              note: 'Missed center',
              moveNumber: 1,
            },
          },
        ],
      }),
    ).toThrow();

    // Orphan node referencing missing repertoireId
    expect(() =>
      BackupPayloadSchema.parse({
        ...baseBackup,
        nodes: [
          {
            id: 'n1',
            repertoireId: 'rep-other',
            parentId: null,
            parentPositionKey: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -',
            positionKey: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -',
            san: 'e4',
            uci: 'e2e4',
            ply: 1,
            isUserMove: true,
            sort: 0,
          },
        ],
      }),
    ).toThrow(/Orphan node/);
  });

  it('rejects oversized PGNs and caps excessive variation nesting', () => {
    const oversized = '1. e4 e5 '.repeat(Math.ceil(MAX_PGN_BYTES / 8));
    expect(() => importPgnToNodes(oversized, 'rep-big', 'w')).toThrow(/exceeds maximum allowed size/);

    const deepOpen = '('.repeat(MAX_PGN_NESTING_DEPTH + 5);
    const deepClose = ')'.repeat(MAX_PGN_NESTING_DEPTH + 5);
    const result = importPgnToNodes(`1. e4 ${deepOpen}1. d4${deepClose} e5`, 'rep-deep', 'w');
    expect(result.nodes.length).toBeGreaterThanOrEqual(2);
    expect(result.warnings.some((w) => w.includes('nested deeper'))).toBe(true);
  });

  it('validates puzzle schemas, unsafe FEN rejection, and v1 backup compatibility', () => {
    expect(CardKindSchema.parse('puzzle')).toBe('puzzle');

    const startFen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
    const pack = PuzzlePackSchema.parse({
      id: 'pack-1',
      title: 'Tactics 101',
      source: 'bundled',
      puzzleCount: 1,
      chapters: ['Forks'],
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    });

    const puzzle = PuzzleRecordSchema.parse({
      id: 'puz-1',
      packId: pack.id,
      number: 1,
      chapter: 'Forks',
      fen: startFen,
      positionKey: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -',
      sideToMove: 'w',
      prompt: 'White to move',
      solutionUcis: ['e2e4'],
      solutionSans: ['e4'],
      altUcisByPly: { '0': ['d2d4'] },
    });
    expect(puzzle.status).toBe('unsolved');

    expect(() =>
      PuzzleRecordSchema.parse({ ...puzzle, fen: `${startFen}\nquit` }),
    ).toThrow(/Invalid or unsafe FEN/);

    const packFile = PuzzlePackFileSchema.parse({
      title: 'Portable Pack',
      puzzles: [
        {
          fen: startFen,
          moves: [{ san: 'e4', uci: 'e2e4', altSans: ['d4'], altUcis: ['d2d4'] }],
        },
      ],
    });
    expect(packFile.version).toBe(1);

    const v1Parsed = BackupPayloadSchema.parse({
      version: 1,
      exportedAt: '2026-01-01T00:00:00.000Z',
      repertoires: [],
      nodes: [],
      cards: [],
      reviewLog: [],
    });
    expect(v1Parsed.puzzlePacks).toEqual([]);
    expect(v1Parsed.puzzles).toEqual([]);

    expect(() =>
      BackupPayloadSchema.parse({
        version: 1,
        exportedAt: '2026-01-01T00:00:00.000Z',
        repertoires: [],
        nodes: [],
        cards: [],
        reviewLog: [],
        puzzlePacks: [],
        puzzles: [puzzle],
      }),
    ).toThrow(/Orphan puzzle/);
  });
});
