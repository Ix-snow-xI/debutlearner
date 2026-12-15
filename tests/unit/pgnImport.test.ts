import { describe, expect, it } from 'vitest';
import {
  detectRepertoireConflicts,
  importPgnToNodes,
  pruneConflictingMoves,
} from '../../src/core/chess/pgnImport';

describe('importPgnToNodes', () => {
  it('parses variations, comments, NAGs, and Lichess arrows/highlights', () => {
    const pgn = `
[Event "Italian Starter"]
[Site "Chess Lab"]

1. e4 { Control the center. [%cal Ge2e4,Ge4d5] [%csl Gd5,Gf5] } 1... e5
2. Nf3! Nc6 (2... Nf6 { Petroff Defense } 3. Nxe5 $1)
3. Bc4 Bc5 { Giuoco Piano }
`;
    const res = importPgnToNodes(pgn, 'italian', 'w');

    expect(res.headers.Event).toBe('Italian Starter');
    expect(res.warnings).toHaveLength(0);
    expect(res.conflicts).toHaveLength(0);

    const e4 = res.nodes.find((n) => n.san === 'e4');
    expect(e4?.isUserMove).toBe(true);
    expect(e4?.comment).toBe('Control the center.');
    expect(e4?.arrows).toEqual([
      { from: 'e2', to: 'e4', color: 'green' },
      { from: 'e4', to: 'd5', color: 'green' },
    ]);
    expect(e4?.highlights).toEqual([
      { square: 'd5', color: 'green' },
      { square: 'f5', color: 'green' },
    ]);

    const nf3 = res.nodes.find((n) => n.san === 'Nf3');
    expect(nf3?.nags).toEqual([1]);

    // Opponent branches Nc6 and Nf6 share Nf3 as parent
    const repliesToNf3 = res.nodes.filter((n) => n.parentId === nf3?.id);
    expect(repliesToNf3.map((n) => n.san)).toEqual(['Nc6', 'Nf6']);
    expect(repliesToNf3.every((n) => !n.isUserMove)).toBe(true);

    const nxe5 = res.nodes.find((n) => n.san === 'Nxe5');
    expect(nxe5?.nags).toEqual([1]);
    expect(nxe5?.isUserMove).toBe(true);
  });

  it('detects repertoire conflicts when two user moves exist for the same position', () => {
    const pgn = '1. e4 e5 2. Nf3 Nc6 3. Bc4 (3. Bb5)';
    const res = importPgnToNodes(pgn, 'conflict-test', 'w');

    expect(res.conflicts).toHaveLength(1);
    expect(res.conflicts[0].moves.map((m) => m.san).sort()).toEqual(['Bb5', 'Bc4']);
  });

  it('warns and skips illegal moves without crashing', () => {
    const pgn = '1. e4 e5 2. Qh9 Nf6';
    const res = importPgnToNodes(pgn, 'bad-move', 'w');

    expect(res.warnings.length).toBeGreaterThan(0);
    expect(res.nodes.map((n) => n.san)).toEqual(['e4', 'e5']);
  });

  it('merges multi-chapter PGNs without duplicate nodes and deduplicates annotations', () => {
    const pgn = `
[StudyName "1.e4 Repertoire"]
[Event "Chapter 1: Spanish"]

1. e4 { Control center. [%cal Ge2e4] [%csl Gd5] } 1... e5 2. Nf3 Nc6 3. Bb5 { Main Spanish. [%cal Gf1b5] } 3... a6

[StudyName "1.e4 Repertoire"]
[Event "Chapter 2: Italian"]

1. e4 { Control center. [%cal Ge2e4] [%csl Gd5] } 1... e5 2. Nf3 Nc6 3. Bc4! { Italian setup. [%cal Gf1c4] } 3... Bc5
`;
    const res = importPgnToNodes(pgn, 'study-merge', 'w');

    expect(res.headers.StudyName).toBe('1.e4 Repertoire');
    expect(res.warnings).toHaveLength(0);

    // Shared prefix nodes appear exactly once
    expect(res.nodes.filter((n) => n.san === 'e4')).toHaveLength(1);
    expect(res.nodes.filter((n) => n.san === 'e5')).toHaveLength(1);
    expect(res.nodes.filter((n) => n.san === 'Nf3')).toHaveLength(1);
    expect(res.nodes.filter((n) => n.san === 'Nc6')).toHaveLength(1);

    const e4 = res.nodes.find((n) => n.san === 'e4');
    expect(e4?.comment).toBe('Control center.');
    expect(e4?.arrows).toEqual([{ from: 'e2', to: 'e4', color: 'green' }]);
    expect(e4?.highlights).toEqual([{ square: 'd5', color: 'green' }]);

    expect(res.conflicts).toHaveLength(1);
    expect(res.conflicts[0].moves.map((m) => m.san).sort()).toEqual(['Bb5', 'Bc4']);
  });

  it('keeps chapters with distinct FEN headers separate under __root__', () => {
    const pgn = `
[Event "After 1.e4"]
[FEN "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1"]

1... Nf6 { Alekhine }

[Event "After 1.d4"]
[FEN "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1"]

1... Nf6 { Indian }
`;
    const res = importPgnToNodes(pgn, 'fen-chapters', 'b');

    expect(res.warnings).toHaveLength(0);
    expect(res.conflicts).toHaveLength(0);
    const rootNf6Nodes = res.nodes.filter((n) => n.parentId === null && n.san === 'Nf6');
    expect(rootNf6Nodes).toHaveLength(2);
    expect(rootNf6Nodes.map((n) => n.comment)).toEqual(['Alekhine', 'Indian']);
  });

  it('ignores [Tag "..."] lines inside brace comments when splitting chapters', () => {
    const pgn = `
[Event "Real Chapter"]

1. e4 { Note with fake header
[Event "Fake Chapter"]
still inside comment } 1... e5 2. Nf3 Nc6
`;
    const res = importPgnToNodes(pgn, 'comment-tags', 'w');

    expect(res.headers.Event).toBe('Real Chapter');
    expect(res.warnings).toHaveLength(0);
    expect(res.nodes.map((n) => n.san)).toEqual(['e4', 'e5', 'Nf3', 'Nc6']);
  });

  it('handles nested {...} comments and stray closing braces without hanging', () => {
    const pgn = '1. e4 { White plays {1-0} } 1... e5 } 2. Nf3';
    const res = importPgnToNodes(pgn, 'nested-braces', 'w');

    expect(res.warnings).toHaveLength(0);
    expect(res.nodes.map((n) => n.san)).toEqual(['e4', 'e5', 'Nf3']);
    expect(res.nodes[0].comment).toBe('White plays {1-0}');
  });

  it('does not leak [FEN] from an empty or comment-only chapter into the next chapter', () => {
    const pgn = `
[Event "Empty Custom FEN"]
[FEN "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1"]
{ Comment only }

[Event "Chapter 2"]
1. e4 e5
`;
    const res = importPgnToNodes(pgn, 'empty-fen-chapter', 'w');

    expect(res.warnings).toHaveLength(0);
    expect(res.nodes.map((n) => n.san)).toEqual(['e4', 'e5']);
    expect(res.nodes[0].parentPositionKey).toMatch(
      /^rnbqkbnr\/pppppppp\/8\/8\/8\/8\/PPPPPPPP\/RNBQKBNR w /,
    );
  });
});

describe('pruneConflictingMoves', () => {
  it('removes unselected conflicting user branches and recursive descendants while preserving kept lines', () => {
    const pgn = '1. e4 e5 2. Nf3 Nc6 3. Bb5 (3. Bc4 Bc5 4. c3 Nf6) 3... a6 4. Ba4';
    const res = importPgnToNodes(pgn, 'prune-test', 'w');
    expect(res.conflicts).toHaveLength(1);

    const conflictPos = res.conflicts[0].positionKey;
    const pruned = pruneConflictingMoves(res.nodes, { [conflictPos]: 'f1b5' });

    expect(pruned.map((n) => n.san)).toEqual(['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4']);
    expect(detectRepertoireConflicts(pruned)).toHaveLength(0);
  });
});
