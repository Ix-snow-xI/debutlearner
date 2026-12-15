export const MAX_PGN_BYTES = 512 * 1024; // 512 KB
export const MAX_PGN_NODES = 5_000;
export const MAX_PGN_NESTING_DEPTH = 32;
export const MAX_COMMENT_LENGTH = 4_000;
export const MAX_BACKUP_BYTES = 10 * 1024 * 1024; // 10 MB
export const MAX_PUZZLE_PACK_BYTES = 5 * 1024 * 1024; // 5 MB
export const FETCH_TIMEOUT_MS = 15_000;
export const MAX_FETCH_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_GAME_HOSTS = new Set([
  'chess.com',
  'www.chess.com',
  'lichess.org',
  'www.lichess.org',
]);

const USERNAME_RE = /^[A-Za-z0-9_-]{1,50}$/;
const LICHESS_GAME_ID_RE = /^[A-Za-z0-9_-]{1,32}$/;
const FORBIDDEN_JSON_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const SAFE_UCI_FEN_RE =
  /^[pnbrqkPNBRQK1-8/]{15,71} [wb] (?:-|K?Q?k?q?) (?:-|[a-h][36]) \d{1,4} \d{1,4}$/;

export function isAllowedGameUrl(raw: string): boolean {
  if (!raw || raw.length > 500) return false;
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'https:') return false;
  if (parsed.username || parsed.password) return false;
  return ALLOWED_GAME_HOSTS.has(parsed.hostname.toLowerCase());
}

export function sanitizeGameUrl(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  return isAllowedGameUrl(trimmed) ? trimmed : undefined;
}

export function isAllowedChessComArchiveUrl(raw: string): boolean {
  if (!raw || raw.length > 500) return false;
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'https:') return false;
  if (parsed.username || parsed.password) return false;
  if (parsed.hostname.toLowerCase() !== 'api.chess.com') return false;
  if (parsed.pathname.includes('..')) return false;
  return /^\/pub\/player\/[A-Za-z0-9_-]{1,50}\/games\/\d{4}\/\d{2}$/.test(parsed.pathname);
}

export function validateUsername(raw: string, platform: 'Chess.com' | 'Lichess'): string {
  const clean = raw.trim();
  if (!clean) {
    throw new Error(`Enter a ${platform} username.`);
  }
  if (!USERNAME_RE.test(clean)) {
    throw new Error(`Invalid ${platform} username format.`);
  }
  return clean;
}

export function isValidLichessGameId(raw: string): boolean {
  return LICHESS_GAME_ID_RE.test(raw);
}

export function safeJsonParse(raw: string): unknown {
  return JSON.parse(raw, (key, value: unknown) => {
    if (FORBIDDEN_JSON_KEYS.has(key)) {
      throw new Error(`Disallowed JSON key "${key}".`);
    }
    return value;
  });
}

export async function readResponseTextWithLimit(res: Response, maxBytes: number): Promise<string> {
  const contentLength = res.headers?.get?.('content-length');
  if (contentLength) {
    const declared = Number.parseInt(contentLength, 10);
    if (Number.isFinite(declared) && declared > maxBytes) {
      throw new Error(`Response exceeded maximum allowed size (${maxBytes} bytes).`);
    }
  }

  if (res.body && typeof res.body.getReader === 'function') {
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let total = 0;
    let out = '';
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.byteLength;
        if (total > maxBytes) {
          await reader.cancel();
          throw new Error(`Response exceeded maximum allowed size (${maxBytes} bytes).`);
        }
        out += decoder.decode(value, { stream: true });
      }
      out += decoder.decode();
      return out;
    } finally {
      reader.releaseLock();
    }
  }

  const text = await res.text();
  if (new TextEncoder().encode(text).byteLength > maxBytes) {
    throw new Error(`Response exceeded maximum allowed size (${maxBytes} bytes).`);
  }
  return text;
}

export function isSafeUciFen(fen: string): boolean {
  const trimmed = fen.trim();
  return (
    trimmed.length > 0 &&
    trimmed.length <= 128 &&
    !/[\r\n\0]/.test(trimmed) &&
    SAFE_UCI_FEN_RE.test(trimmed)
  );
}

export function assertSafeUciFen(fen: string): string {
  const trimmed = fen.trim();
  if (!isSafeUciFen(trimmed)) {
    throw new Error('Invalid or unsafe FEN passed to engine.');
  }
  return trimmed;
}
