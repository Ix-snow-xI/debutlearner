import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  createPastedGame,
  fetchChessComGames,
  fetchLichessGames,
  fetchLichessStudyPgn,
  parseLichessStudyUrl,
} from '../../src/core/games/gameFetcher';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('parseLichessStudyUrl', () => {
  it.each([
    ['https://lichess.org/study/abcdefgh', { studyId: 'abcdefgh' }],
    ['https://www.lichess.org/study/abcdefgh/12345678', { studyId: 'abcdefgh', chapterId: '12345678' }],
    ['lichess.org/study/AbCd1234', { studyId: 'AbCd1234' }],
    ['AbCd1234', { studyId: 'AbCd1234' }],
  ])('parses valid study input %s', (input, expected) => {
    expect(parseLichessStudyUrl(input)).toEqual(expected);
  });

  it.each([
    '',
    '   ',
    'short',
    'tooLongStudyId123',
    'https://chess.com/study/abcdefgh',
    'https://lichess.org/abcdefgh',
    'https://lichess.org/study/abcdefgh/chap1/extra',
  ])('returns null for invalid study input %s', (input) => {
    expect(parseLichessStudyUrl(input)).toBeNull();
  });
});

describe('fetchLichessStudyPgn', () => {
  it('extracts StudyName title and PGN from study API', async () => {
    const samplePgn = `[StudyName "My Spanish"]\n[Event "Chapter 1"]\n\n1. e4 e5 2. Nf3 *`;
    const fetchMock = vi.fn().mockResolvedValue(new Response(samplePgn, { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    const res = await fetchLichessStudyPgn('https://lichess.org/study/abcdefgh');
    expect(fetchMock).toHaveBeenCalledWith(
      'https://lichess.org/api/study/abcdefgh.pgn',
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
    expect(res.title).toBe('My Spanish');
    expect(res.pgn).toContain('1. e4 e5 2. Nf3 *');
  });

  it('falls back to Event title for single-chapter URL and omits "?" title', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response('[Event "Vienna Gambit"]\n\n1. e4 e5 2. Nc3 *', { status: 200 }))
      .mockResolvedValueOnce(new Response('[Event "?"]\n\n1. d4 d5 *', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    const withEvent = await fetchLichessStudyPgn('https://lichess.org/study/abcdefgh/chap1234');
    expect(fetchMock).toHaveBeenNthCalledWith(
      1,
      'https://lichess.org/api/study/abcdefgh/chap1234.pgn',
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
    expect(withEvent.title).toBe('Vienna Gambit');

    const questionTitle = await fetchLichessStudyPgn('abcdefgh');
    expect(questionTitle.title).toBeUndefined();
  });

  it('throws descriptive errors for invalid URL, 404, 403, empty PGN, and network failures', async () => {
    await expect(fetchLichessStudyPgn('not-a-study')).rejects.toThrow(/Invalid Lichess study URL/);

    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValueOnce(new Response('', { status: 404 }))
        .mockResolvedValueOnce(new Response('', { status: 403 }))
        .mockResolvedValueOnce(new Response('   ', { status: 200 }))
        .mockRejectedValueOnce(new Error('offline')),
    );

    await expect(fetchLichessStudyPgn('abcdefgh')).rejects.toThrow(/404/);
    await expect(fetchLichessStudyPgn('abcdefgh')).rejects.toThrow(/private|403/);
    await expect(fetchLichessStudyPgn('abcdefgh')).rejects.toThrow(/empty PGN/i);
    await expect(fetchLichessStudyPgn('abcdefgh')).rejects.toThrow(/Network error/i);
  });

  it('rejects HTTP 200 HTML responses with a descriptive error', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          new Response('<!DOCTYPE html><html><body>Rate limited</body></html>', { status: 200 }),
        ),
    );

    await expect(fetchLichessStudyPgn('abcdefgh')).rejects.toThrow(/HTML instead of PGN/i);
  });
});

describe('fetchChessComGames & fetchLichessGames', () => {
  it('fetches newest Chess.com archives in reverse order, skips empty PGNs, and normalizes color/result', async () => {
    const fetchMock = vi.fn(async (url: string) => {
      if (url.endsWith('/games/archives')) {
        return new Response(
          JSON.stringify({
            archives: [
              'https://api.chess.com/pub/player/alice/games/2025/01',
              'https://api.chess.com/pub/player/alice/games/2025/02',
            ],
          }),
          { status: 200 },
        );
      }
      if (url.endsWith('/2025/02')) {
        return new Response(
          JSON.stringify({
            games: [
              {
                url: 'https://www.chess.com/game/live/1',
                pgn: '1. e4 e5 *',
                end_time: 1700000000,
                time_class: 'rapid',
                white: { username: 'Alice', result: 'win' },
                black: { username: 'Bob', result: 'resigned' },
              },
              { url: 'https://www.chess.com/game/live/no-pgn', end_time: 1700000100 },
            ],
          }),
          { status: 200 },
        );
      }
      return new Response(
        JSON.stringify({
          games: [
            {
              url: 'https://www.chess.com/game/live/2',
              pgn: '1. d4 d5 *',
              end_time: 1699000000,
              time_class: 'blitz',
              white: { username: 'Carol', result: 'win' },
              black: { username: 'alice', result: 'checkmated' },
            },
          ],
        }),
        { status: 200 },
      );
    });
    vi.stubGlobal('fetch', fetchMock);

    const games = await fetchChessComGames(' Alice ', 2);
    expect(games).toHaveLength(2);
    expect(games[0]).toMatchObject({
      source: 'chess.com',
      userColor: 'w',
      title: 'vs Bob (White)',
      result: 'win',
      timeClass: 'rapid',
    });
    expect(games[1]).toMatchObject({
      source: 'chess.com',
      userColor: 'b',
      title: 'vs Carol (Black)',
      result: 'checkmated',
      timeClass: 'blitz',
    });
  });

  it('handles Chess.com validation and HTTP errors', async () => {
    await expect(fetchChessComGames('   ')).rejects.toThrow('Enter a Chess.com username.');

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('', { status: 404 })));
    await expect(fetchChessComGames('missing_user')).rejects.toThrow(/404/);
  });

  it('parses Lichess NDJSON games, skips malformed/empty entries, and normalizes win/loss/draw', async () => {
    const ndjson = [
      JSON.stringify({
        id: 'g1',
        pgn: '1. e4 c5 *',
        createdAt: 1700000000000,
        speed: 'blitz',
        winner: 'white',
        players: { white: { user: { name: 'Hero' } }, black: { user: { name: 'Villain' } } },
      }),
      '{bad-json',
      JSON.stringify({ id: 'no-pgn', players: {} }),
      JSON.stringify({
        id: 'g2',
        pgn: '1. d4 Nf6 *',
        speed: 'rapid',
        winner: 'white',
        players: { white: { user: { name: 'Opp' } }, black: { user: { name: 'hero' } } },
      }),
      JSON.stringify({
        id: 'g3',
        pgn: '1. c4 e5 *',
        speed: 'classical',
        players: { white: { user: { name: 'Hero' } }, black: { user: { name: 'Peer' } } },
      }),
    ].join('\n');

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(ndjson, { status: 200 })));

    const games = await fetchLichessGames('Hero', 5);
    expect(games).toHaveLength(3);
    expect(games[0]).toMatchObject({ id: 'lichess-g1', userColor: 'w', result: 'win', timeClass: 'blitz' });
    expect(games[1]).toMatchObject({ id: 'lichess-g2', userColor: 'b', result: 'loss', timeClass: 'rapid' });
    expect(games[2]).toMatchObject({ id: 'lichess-g3', userColor: 'w', result: 'draw', timeClass: 'classical' });
  });

  it('handles Lichess validation/HTTP errors and createPastedGame', async () => {
    await expect(fetchLichessGames('')).rejects.toThrow('Enter a Lichess username.');

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('', { status: 429 })));
    await expect(fetchLichessGames('hero')).rejects.toThrow(/429/);

    const pasted = createPastedGame('1. e4 e5 *', 'b');
    expect(pasted.source).toBe('pgn');
    expect(pasted.userColor).toBe('b');
    expect(pasted.title).toBe('Pasted Game (Black)');
  });
});
