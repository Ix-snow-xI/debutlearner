import type { BoardColor } from '../validation/schemas';
import {
  FETCH_TIMEOUT_MS,
  isAllowedChessComArchiveUrl,
  isValidLichessGameId,
  MAX_FETCH_BYTES,
  MAX_PGN_BYTES,
  readResponseTextWithLimit,
  safeJsonParse,
  sanitizeGameUrl,
  validateUsername,
} from '../validation/security';

export const DEFAULT_CHESSCOM_USER = '';
export const DEFAULT_LICHESS_USER = '';

export interface ImportedGame {
  id: string;
  source: 'chess.com' | 'lichess' | 'pgn';
  title: string;
  url?: string;
  userColor: BoardColor;
  pgn: string;
  playedAt: string;
  result: string;
  timeClass?: string;
}

interface ChessComArchiveGame {
  url?: string;
  pgn?: string;
  end_time?: number;
  time_class?: string;
  white?: { username?: string; result?: string };
  black?: { username?: string; result?: string };
}

export async function fetchChessComGames(
  username: string,
  limit = 10,
): Promise<ImportedGame[]> {
  const cleanUser = validateUsername(username, 'Chess.com').toLowerCase();
  const safeLimit = Math.max(1, Math.min(50, Math.trunc(limit)));

  const archRes = await fetch(
    `https://api.chess.com/pub/player/${encodeURIComponent(cleanUser)}/games/archives`,
    { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) },
  );
  if (!archRes.ok) {
    throw new Error(`Chess.com lookup failed (${archRes.status}) for "${cleanUser}".`);
  }

  const archText = await readResponseTextWithLimit(archRes, MAX_FETCH_BYTES);
  const archData = safeJsonParse(archText) as { archives?: unknown[] };
  const archives = (archData.archives ?? []).filter(
    (entry): entry is string => typeof entry === 'string' && isAllowedChessComArchiveUrl(entry),
  );
  if (archives.length === 0) return [];

  const collected: ImportedGame[] = [];
  for (let i = archives.length - 1; i >= 0 && collected.length < safeLimit; i--) {
    const monthRes = await fetch(archives[i], { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
    if (!monthRes.ok) continue;
    const monthText = await readResponseTextWithLimit(monthRes, MAX_FETCH_BYTES);
    const monthData = safeJsonParse(monthText) as { games?: ChessComArchiveGame[] };
    const games = (monthData.games ?? []).slice().reverse();

    for (const g of games) {
      if (collected.length >= safeLimit) break;
      if (!g.pgn) continue;
      const whiteName = g.white?.username ?? 'White';
      const blackName = g.black?.username ?? 'Black';
      const isWhite = whiteName.toLowerCase() === cleanUser;
      const userColor: BoardColor = isWhite ? 'w' : 'b';
      const opponent = isWhite ? blackName : whiteName;
      const userRes = isWhite ? g.white?.result : g.black?.result;
      const safeUrl = sanitizeGameUrl(g.url);

      collected.push({
        id: safeUrl ?? `chesscom-${g.end_time ?? collected.length}`,
        source: 'chess.com',
        title: `vs ${opponent} (${isWhite ? 'White' : 'Black'})`,
        url: safeUrl,
        userColor,
        pgn: g.pgn,
        playedAt: g.end_time ? new Date(g.end_time * 1000).toISOString() : new Date().toISOString(),
        result: userRes ?? '*',
        timeClass: g.time_class,
      });
    }
  }

  return collected;
}

interface LichessNdjsonGame {
  id: string;
  pgn?: string;
  createdAt?: number;
  speed?: string;
  winner?: 'white' | 'black';
  players?: {
    white?: { user?: { name?: string } };
    black?: { user?: { name?: string } };
  };
}

export async function fetchLichessGames(
  username: string,
  limit = 10,
): Promise<ImportedGame[]> {
  const cleanUser = validateUsername(username, 'Lichess');
  const safeLimit = Math.max(1, Math.min(50, Math.trunc(limit)));

  const url = `https://lichess.org/api/games/user/${encodeURIComponent(
    cleanUser,
  )}?max=${safeLimit}&pgnInJson=true&opening=true`;

  const res = await fetch(url, {
    headers: { Accept: 'application/x-ndjson' },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) {
    throw new Error(`Lichess lookup failed (${res.status}) for "${cleanUser}".`);
  }

  const text = await readResponseTextWithLimit(res, MAX_FETCH_BYTES);
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const games: ImportedGame[] = [];
  for (const line of lines) {
    try {
      const g = safeJsonParse(line) as LichessNdjsonGame;
      if (!g.pgn) continue;
      const whiteName = g.players?.white?.user?.name ?? 'White';
      const blackName = g.players?.black?.user?.name ?? 'Black';
      const isWhite = whiteName.toLowerCase() === cleanUser.toLowerCase();
      const userColor: BoardColor = isWhite ? 'w' : 'b';
      const opponent = isWhite ? blackName : whiteName;
      const result = !g.winner
        ? 'draw'
        : (g.winner === 'white') === isWhite
          ? 'win'
          : 'loss';
      const safeId = typeof g.id === 'string' && isValidLichessGameId(g.id) ? g.id : undefined;

      games.push({
        id: safeId ? `lichess-${safeId}` : `lichess-${g.createdAt ?? games.length}`,
        source: 'lichess',
        title: `vs ${opponent} (${isWhite ? 'White' : 'Black'})`,
        url: safeId ? `https://lichess.org/${safeId}` : undefined,
        userColor,
        pgn: g.pgn,
        playedAt: g.createdAt ? new Date(g.createdAt).toISOString() : new Date().toISOString(),
        result,
        timeClass: g.speed,
      });
    } catch {
      // skip malformed NDJSON line
    }
  }

  return games;
}

export function createPastedGame(pgn: string, userColor: BoardColor): ImportedGame {
  return {
    id: `pgn-${crypto.randomUUID().slice(0, 8)}`,
    source: 'pgn',
    title: `Pasted Game (${userColor === 'w' ? 'White' : 'Black'})`,
    userColor,
    pgn,
    playedAt: new Date().toISOString(),
    result: '*',
  };
}

export function parseLichessStudyUrl(
  input: string,
): { studyId: string; chapterId?: string } | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (!trimmed.includes('/') && !trimmed.includes(':')) {
    return /^[A-Za-z0-9]{8}$/.test(trimmed) ? { studyId: trimmed } : null;
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(trimmed.startsWith('http://') || trimmed.startsWith('https://') ? trimmed : `https://${trimmed}`);
  } catch {
    return null;
  }

  const host = parsedUrl.hostname.toLowerCase();
  if (host !== 'lichess.org' && host !== 'www.lichess.org') {
    return null;
  }

  const parts = parsedUrl.pathname.split('/').filter(Boolean);
  if (parts[0] !== 'study' || parts.length < 2 || parts.length > 3) {
    return null;
  }

  const studyId = parts[1];
  const chapterId = parts[2];
  if (!/^[A-Za-z0-9_-]{4,32}$/.test(studyId)) {
    return null;
  }
  if (chapterId !== undefined && !/^[A-Za-z0-9_-]{4,32}$/.test(chapterId)) {
    return null;
  }

  return chapterId ? { studyId, chapterId } : { studyId };
}

export async function fetchLichessStudyPgn(
  urlOrId: string,
): Promise<{ title?: string; pgn: string }> {
  const parsed = parseLichessStudyUrl(urlOrId);
  if (!parsed) {
    throw new Error(
      'Invalid Lichess study URL or ID. Expected https://lichess.org/study/<id> or an 8-character study ID.',
    );
  }

  const apiUrl = `https://lichess.org/api/study/${encodeURIComponent(parsed.studyId)}${
    parsed.chapterId ? `/${encodeURIComponent(parsed.chapterId)}` : ''
  }.pgn`;

  let res: Response;
  try {
    res = await fetch(apiUrl, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
  } catch {
    throw new Error('Network error while fetching Lichess study. Check your connection and try again.');
  }

  if (!res.ok) {
    if (res.status === 404) {
      throw new Error('Lichess study not found (404). Check the study URL or ID.');
    }
    if (res.status === 403 || res.status === 401) {
      throw new Error(`Lichess study is private or access was denied (${res.status}).`);
    }
    throw new Error(`Lichess study fetch failed (${res.status}).`);
  }

  const pgn = (await readResponseTextWithLimit(res, MAX_PGN_BYTES)).trim();
  if (!pgn) {
    throw new Error('Lichess study returned an empty PGN.');
  }
  if (pgn.trimStart().startsWith('<')) {
    throw new Error(
      'Lichess returned HTML instead of PGN (study may be private or rate-limited).',
    );
  }

  const studyNameMatch = /^\[StudyName\s+"([^"]+)"\]/m.exec(pgn);
  const eventMatch = /^\[Event\s+"([^"]+)"\]/m.exec(pgn);
  const rawTitle = (studyNameMatch?.[1] ?? eventMatch?.[1])?.trim();
  const title = rawTitle && rawTitle !== '?' ? rawTitle : undefined;

  return { title, pgn };
}
