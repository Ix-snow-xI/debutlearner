import { describe, expect, it } from 'vitest';
import { importPgnToNodes } from '../../src/core/chess/pgnImport';
import {
  getRepertoireStats,
  nodeCardKey,
  pickNextDrillLine,
} from '../../src/core/chess/drillPlanner';
import { createNewCard, scheduleReview } from '../../src/core/scheduler/fsrs';
import type { CardRecord } from '../../src/core/validation/schemas';

describe('drillPlanner', () => {
  const pgn = '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 (3... Nf6 4. Ng5)';
  const { nodes } = importPgnToNodes(pgn, 'rep1', 'w');

  it('computes due and new stats and selects shallowest new line first', () => {
    const now = new Date('2026-01-01T12:00:00.000Z');
    const cards = new Map<string, CardRecord>();
    for (const n of nodes) {
      if (!n.isUserMove) continue;
      const c = createNewCard('opening', n.parentPositionKey, n.uci, [n.uci], now);
      cards.set(c.cardKey, c);
    }

    const stats = getRepertoireStats(nodes, cards, now);
    expect(stats.totalCards).toBe(4); // e4, Nf3, Bc4, Ng5
    expect(stats.dueCards).toBe(4);
    expect(stats.newCards).toBe(4);

    const plan = pickNextDrillLine(nodes, cards, now);
    expect(plan).not.toBeNull();
    expect(plan!.firstDueIndex).toBe(0);
    expect(plan!.line[0].san).toBe('e4');
  });

  it('fast-forwards past already-scheduled setup moves to reach due sideline', () => {
    const now = new Date('2026-01-01T12:00:00.000Z');
    const cards = new Map<string, CardRecord>();
    for (const n of nodes) {
      if (!n.isUserMove) continue;
      let c = createNewCard('opening', n.parentPositionKey, n.uci, [n.uci], now);
      // Mark e4, Nf3, Bc4 as reviewed Good (scheduled into future), leave Ng5 due
      if (n.san !== 'Ng5') {
        c = scheduleReview(c, 3, now);
      }
      cards.set(nodeCardKey(n), c);
    }

    const plan = pickNextDrillLine(nodes, cards, now);
    expect(plan).not.toBeNull();
    expect(plan!.line.map((n) => n.san)).toEqual(['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'Ng5']);
    expect(plan!.firstDueIndex).toBe(6); // Ng5 is index 6
  });
});
