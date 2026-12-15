import { Chess } from 'chess.js';
import type { BoardColor, RepertoireNode } from '../validation/schemas';
import { positionKey } from '../chess/positionKey';

export interface BookDeviation {
  positionKey: string;
  playedSan: string;
  playedUci: string;
  expectedSan: string;
  expectedUci: string;
  moveNumber: number;
  note: string;
}

/**
 * Walks a game PGN against the user's repertoire nodes (for `userColor`)
 * and returns the first position where the user left their own opening book.
 */
export function findFirstBookDeviation(
  pgn: string,
  userColor: BoardColor,
  repertoireNodes: RepertoireNode[],
): BookDeviation | null {
  const bookByPos = new Map<string, RepertoireNode[]>();
  for (const node of repertoireNodes) {
    if (!node.isUserMove) continue;
    const list = bookByPos.get(node.parentPositionKey) ?? [];
    list.push(node);
    bookByPos.set(node.parentPositionKey, list);
  }
  for (const list of bookByPos.values()) {
    list.sort((a, b) => a.sort - b.sort);
  }

  if (bookByPos.size === 0) return null;

  const game = new Chess();
  try {
    game.loadPgn(pgn);
  } catch {
    return null;
  }

  const history = game.history({ verbose: true });
  const replay = new Chess();
  let matchedUserMoves = 0;

  for (let i = 0; i < history.length; i++) {
    const mv = history[i];
    const beforeKey = positionKey(replay.fen());

    if (mv.color === userColor) {
      const bookNodes = bookByPos.get(beforeKey);
      const playedUci = `${mv.from}${mv.to}${mv.promotion ?? ''}`;
      if (bookNodes && bookNodes.length > 0) {
        const matched = bookNodes.some((n) => n.uci === playedUci);
        if (matched) {
          matchedUserMoves += 1;
        } else if (matchedUserMoves > 0) {
          // Only flag after the user has actually entered a repertoire (avoids Move-1 false positives)
          const primary = bookNodes[0];
          const moveNumber = Math.floor(i / 2) + 1;
          const prefix = `Repertoire plays ${primary.san} here (you played ${mv.san}).`;
          return {
            positionKey: beforeKey,
            playedSan: mv.san,
            playedUci,
            expectedSan: primary.san,
            expectedUci: primary.uci,
            moveNumber,
            note: primary.comment ? `${prefix} ${primary.comment}` : prefix,
          };
        }
      }
    }

    replay.move(mv);
  }

  return null;
}
