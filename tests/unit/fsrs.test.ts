import { describe, expect, it } from 'vitest';
import {
  createNewCard,
  replayReviewLog,
  scheduleReview,
} from '../../src/core/scheduler/fsrs';
import type { ReviewEvent } from '../../src/core/validation/schemas';
import { START_POSITION_KEY } from '../../src/core/chess/positionKey';

describe('FSRS scheduler & replayReviewLog', () => {
  it('replays append-only review events deterministically regardless of input order', () => {
    const base = {
      cardKind: 'opening' as const,
      positionKey: START_POSITION_KEY,
      expectedUci: 'e2e4',
      acceptedUcis: ['e2e4'],
    };

    const t1 = new Date('2026-01-01T10:00:00.000Z');
    const t2 = new Date('2026-01-02T10:00:00.000Z');
    const t3 = new Date('2026-01-06T10:00:00.000Z');

    // Incremental scheduling
    let incremental = createNewCard(base.cardKind, base.positionKey, base.expectedUci, base.acceptedUcis, t1);
    incremental = scheduleReview(incremental, 3, t1); // Good
    incremental = scheduleReview(incremental, 3, t2); // Good
    incremental = scheduleReview(incremental, 1, t3); // Again (lapse)

    // Out-of-order events passed to replayReviewLog
    const events: ReviewEvent[] = [
      { id: '3', cardKey: incremental.cardKey, cardKind: 'opening', rating: 1, reviewedAt: t3.toISOString(), durationMs: 4000 },
      { id: '1', cardKey: incremental.cardKey, cardKind: 'opening', rating: 3, reviewedAt: t1.toISOString(), durationMs: 1200 },
      { id: '2', cardKey: incremental.cardKey, cardKind: 'opening', rating: 3, reviewedAt: t2.toISOString(), durationMs: 900 },
    ];

    const replayed = replayReviewLog(base, events);

    expect(replayed).toEqual(incremental);
    expect(replayed.reps).toBe(3);
    expect(replayed.lapses).toBe(1);
  });

  it('schedules Again sooner than Good', () => {
    const now = new Date('2026-01-01T12:00:00.000Z');
    const card = createNewCard('opening', START_POSITION_KEY, 'e2e4', ['e2e4'], now);

    const again = scheduleReview(card, 1, now);
    const good = scheduleReview(card, 3, now);

    expect(new Date(again.due).getTime()).toBeLessThan(new Date(good.due).getTime());
  });

  it('preserves mistake sourceMeta across reviews', () => {
    const now = new Date('2026-01-01T12:00:00.000Z');
    const card = {
      ...createNewCard('mistake', START_POSITION_KEY, 'd1e2', ['d1e2'], now),
      sourceMeta: {
        color: 'w' as const,
        gameTitle: 'vs Opponent (White)',
        playedSan: 'c3',
        bestSan: 'Qe2',
        evalDropCp: 260,
        kind: 'blunder' as const,
        note: 'Move 12: c3 dropped eval +0.8 → -1.8 (-2.6). Best line: Qe2.',
        moveNumber: 12,
      },
    };
    const reviewed = scheduleReview(card, 1, now);
    expect(reviewed.sourceMeta).toEqual(card.sourceMeta);
  });
});
