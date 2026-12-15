import { Chess } from 'chess.js';
import type {
  AnnotationColor,
  Arrow,
  BoardColor,
  Highlight,
  RepertoireNode,
} from '../validation/schemas';
import { positionKey, START_FEN } from './positionKey';
import {
  MAX_COMMENT_LENGTH,
  MAX_PGN_BYTES,
  MAX_PGN_NESTING_DEPTH,
  MAX_PGN_NODES,
} from '../validation/security';

export interface RepertoireConflict {
  positionKey: string;
  moves: { san: string; uci: string; nodeId: string }[];
}

export interface PgnImportResult {
  headers: Record<string, string>;
  nodes: RepertoireNode[];
  conflicts: RepertoireConflict[];
  warnings: string[];
}

const COLOR_MAP: Record<string, AnnotationColor> = {
  G: 'green',
  R: 'red',
  Y: 'yellow',
  B: 'blue',
};

const INLINE_NAG_MAP: Record<string, number> = {
  '!': 1,
  '?': 2,
  '!!': 3,
  '??': 4,
  '!?': 5,
  '?!': 6,
};

interface ParsedAnnotations {
  comment?: string;
  arrows: Arrow[];
  highlights: Highlight[];
}

export function parseCommentAnnotations(raw: string): ParsedAnnotations {
  const arrows: Arrow[] = [];
  const highlights: Highlight[] = [];

  const cleaned = raw
    .replace(/\[%cal\s+([^\]]+)\]/g, (_match, body: string) => {
      for (const token of body.split(',').map((s) => s.trim())) {
        const m = /^([GRYB])([a-h][1-8])([a-h][1-8])$/.exec(token);
        if (m) {
          arrows.push({ from: m[2], to: m[3], color: COLOR_MAP[m[1]] });
        }
      }
      return '';
    })
    .replace(/\[%csl\s+([^\]]+)\]/g, (_match, body: string) => {
      for (const token of body.split(',').map((s) => s.trim())) {
        const m = /^([GRYB])([a-h][1-8])$/.exec(token);
        if (m) {
          highlights.push({ square: m[2], color: COLOR_MAP[m[1]] });
        }
      }
      return '';
    })
    .replace(/\[%[a-zA-Z]+\s+[^\]]*\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  return {
    comment: cleaned.length > 0 ? cleaned : undefined,
    arrows,
    highlights,
  };
}

type Token =
  | { type: 'comment'; value: string }
  | { type: 'lparen' }
  | { type: 'rparen' }
  | { type: 'nag'; value: number }
  | { type: 'word'; value: string };

function tokenizeMoveText(text: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < text.length) {
    const ch = text[i];

    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    if (ch === ';') {
      while (i < text.length && text[i] !== '\n') i++;
      continue;
    }

    if (ch === '{') {
      let depth = 1;
      let j = i + 1;
      while (j < text.length && depth > 0) {
        if (text[j] === '{') depth++;
        else if (text[j] === '}') depth--;
        j++;
      }
      const value = depth === 0 ? text.slice(i + 1, j - 1) : text.slice(i + 1);
      tokens.push({ type: 'comment', value });
      i = j;
      continue;
    }

    if (ch === '(') {
      tokens.push({ type: 'lparen' });
      i++;
      continue;
    }

    if (ch === ')') {
      tokens.push({ type: 'rparen' });
      i++;
      continue;
    }

    if (ch === '$') {
      let j = i + 1;
      while (j < text.length && /\d/.test(text[j])) j++;
      const num = Number.parseInt(text.slice(i + 1, j), 10);
      if (!Number.isNaN(num) && num > 0) {
        tokens.push({ type: 'nag', value: num });
      }
      i = j;
      continue;
    }

    let j = i;
    while (j < text.length && !/[\s{}();]/.test(text[j])) j++;
    if (j === i) {
      i += 1;
      continue;
    }
    tokens.push({ type: 'word', value: text.slice(i, j) });
    i = j;
  }

  return tokens;
}

const RESULT_TOKENS = new Set(['1-0', '0-1', '1/2-1/2', '*']);

interface PgnSegment {
  headers: Record<string, string>;
  moveText: string;
}

function splitPgnSegments(pgn: string): PgnSegment[] {
  const lines = pgn.replace(/\r\n/g, '\n').split('\n');
  const segments: PgnSegment[] = [];
  let currentHeaders: Record<string, string> = {};
  let currentMoveLines: string[] = [];
  let hasMoveText = false;
  let inHeaderBlock = false;
  let braceDepth = 0;

  for (const line of lines) {
    const trimmed = line.trim();

    if (braceDepth === 0) {
      const headerMatch = /^\[([A-Za-z0-9_]+)\s+"(.*)"\]$/.exec(trimmed);
      if (headerMatch) {
        const tag = headerMatch[1];
        const hasExistingHeaders = Object.keys(currentHeaders).length > 0;
        if (
          hasMoveText ||
          (!inHeaderBlock && hasExistingHeaders) ||
          Object.prototype.hasOwnProperty.call(currentHeaders, tag)
        ) {
          segments.push({
            headers: currentHeaders,
            moveText: currentMoveLines.join('\n'),
          });
          currentHeaders = {};
          currentMoveLines = [];
          hasMoveText = false;
        }
        inHeaderBlock = true;
        currentHeaders[tag] = headerMatch[2];
        continue;
      }
      inHeaderBlock = false;
    }

    currentMoveLines.push(line);

    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (braceDepth > 0) {
        if (ch === '{') {
          braceDepth++;
        } else if (ch === '}') {
          braceDepth--;
        }
        continue;
      }
      if (ch === ';') {
        break;
      }
      if (ch === '{') {
        braceDepth = 1;
        continue;
      }
      if (!/\s/.test(ch)) {
        hasMoveText = true;
      }
    }
  }

  if (Object.keys(currentHeaders).length > 0 || hasMoveText) {
    segments.push({
      headers: currentHeaders,
      moveText: currentMoveLines.join('\n'),
    });
  }

  return segments;
}

/**
 * Parses an annotated PGN (including multi-chapter PGNs, recursive variations,
 * comments, NAGs, and Lichess [%cal]/[%csl] shapes) into a normalized RepertoireNode tree.
 */
export function importPgnToNodes(
  pgn: string,
  repertoireId: string,
  userColor: BoardColor,
): PgnImportResult {
  if (new TextEncoder().encode(pgn).byteLength > MAX_PGN_BYTES) {
    throw new Error(`PGN exceeds maximum allowed size (${MAX_PGN_BYTES / 1024} KB).`);
  }
  const segments = splitPgnSegments(pgn);
  const headers = segments.find((s) => Object.keys(s.headers).length > 0)?.headers ?? {};
  const nodes: RepertoireNode[] = [];
  const warnings: string[] = [];
  let nodeLimitWarned = false;
  let depthLimitWarned = false;
  const childCountByParent = new Map<string, number>();
  // Deduplicate identical moves under the same parent + parent position (e.g. merged chapters)
  const existingByParentAndUci = new Map<string, RepertoireNode>();
  const seenCommentsByNode = new Map<string, Set<string>>();
  let nodeSeq = 0;

  interface Cursor {
    fen: string;
    nodeId: string | null;
    ply: number;
  }

  function appendCommentUnique(node: RepertoireNode, comment: string) {
    let seen = seenCommentsByNode.get(node.id);
    if (!seen) {
      seen = new Set();
      seenCommentsByNode.set(node.id, seen);
    }
    if (seen.has(comment)) return;
    seen.add(comment);
    const merged = node.comment ? `${node.comment} ${comment}` : comment;
    node.comment = merged.length > MAX_COMMENT_LENGTH ? merged.slice(0, MAX_COMMENT_LENGTH) : merged;
  }

  function appendAnnotationsUnique(node: RepertoireNode, parsed: ParsedAnnotations) {
    if (parsed.comment) {
      appendCommentUnique(node, parsed.comment);
    }
    for (const arrow of parsed.arrows) {
      const existing = node.arrows ?? [];
      if (!existing.some((a) => a.from === arrow.from && a.to === arrow.to && a.color === arrow.color)) {
        node.arrows = [...existing, arrow];
      }
    }
    for (const hl of parsed.highlights) {
      const existing = node.highlights ?? [];
      if (!existing.some((h) => h.square === hl.square && h.color === hl.color)) {
        node.highlights = [...existing, hl];
      }
    }
  }

  function appendNagUnique(node: RepertoireNode, nag: number) {
    const existing = node.nags ?? [];
    if (!existing.includes(nag)) {
      node.nags = [...existing, nag];
    }
  }

  for (const segment of segments) {
    let startFen = START_FEN;
    if (segment.headers.FEN) {
      try {
        startFen = new Chess(segment.headers.FEN).fen();
      } catch {
        warnings.push(`Skipped chapter with invalid FEN "${segment.headers.FEN}".`);
        continue;
      }
    }

    const tokens = tokenizeMoveText(segment.moveText);
    if (tokens.length === 0) continue;

    const rootCursor: Cursor = { fen: startFen, nodeId: null, ply: 0 };

    const skipVariation = (startIdx: number): number => {
      let idx = startIdx;
      let depth = 1;
      while (idx < tokens.length && depth > 0) {
        if (tokens[idx].type === 'lparen') depth++;
        else if (tokens[idx].type === 'rparen') depth--;
        idx++;
      }
      return idx;
    };

    const parseBranch = (startIdx: number, initialCursor: Cursor, depth = 0): number => {
      let idx = startIdx;
      let cursor: Cursor = { ...initialCursor };
      let prevCursor: Cursor | null = null;
      let lastNode: RepertoireNode | null = null;

      while (idx < tokens.length) {
        const tok = tokens[idx];

        if (tok.type === 'rparen') {
          return idx + 1;
        }

        if (tok.type === 'lparen') {
          if (depth + 1 > MAX_PGN_NESTING_DEPTH) {
            if (!depthLimitWarned) {
              warnings.push(`Skipped variations nested deeper than ${MAX_PGN_NESTING_DEPTH} levels.`);
              depthLimitWarned = true;
            }
            idx = skipVariation(idx + 1);
            continue;
          }
          // RAV (variation) branches from the position BEFORE the last move played
          const branchStart = prevCursor ?? cursor;
          idx = parseBranch(idx + 1, branchStart, depth + 1);
          continue;
        }

        if (tok.type === 'comment') {
          if (lastNode) {
            appendAnnotationsUnique(lastNode, parseCommentAnnotations(tok.value));
          }
          idx++;
          continue;
        }

        if (tok.type === 'nag') {
          if (lastNode) {
            appendNagUnique(lastNode, tok.value);
          }
          idx++;
          continue;
        }

        // Word token: skip move numbers ("1.", "12...", "...") and game results
        const rawWord = tok.value;
        if (RESULT_TOKENS.has(rawWord) || /^\d+\.+$/.test(rawWord) || rawWord === '...') {
          idx++;
          continue;
        }

        // Strip leading move number glued to SAN (e.g. "1.e4" or "1...e5")
        const strippedNum = rawWord.replace(/^\d+\.+/, '');
        if (!strippedNum) {
          idx++;
          continue;
        }

        // Separate trailing inline NAG symbols like "Nf3!" or "Bb5?!"
        let sanCandidate = strippedNum;
        let inlineNag: number | undefined;
        for (const suffix of ['!!', '??', '!?', '?!', '!', '?']) {
          if (sanCandidate.endsWith(suffix)) {
            inlineNag = INLINE_NAG_MAP[suffix];
            sanCandidate = sanCandidate.slice(0, -suffix.length);
            break;
          }
        }

        const chess = new Chess(cursor.fen);
        let moveResult;
        try {
          moveResult = chess.move(sanCandidate);
        } catch {
          warnings.push(`Skipped illegal move "${sanCandidate}" at ply ${cursor.ply + 1}`);
          idx++;
          continue;
        }

        const uci = `${moveResult.from}${moveResult.to}${moveResult.promotion ?? ''}`;
        const parentKey = cursor.nodeId ?? '__root__';
        const parentPosKey = positionKey(cursor.fen);
        const dedupeKey = `${parentKey}:${parentPosKey}:${uci}`;
        const existing = existingByParentAndUci.get(dedupeKey);

        const nextFen = chess.fen();
        const nextPly = cursor.ply + 1;

        if (existing) {
          if (inlineNag) {
            appendNagUnique(existing, inlineNag);
          }
          prevCursor = { ...cursor };
          cursor = { fen: nextFen, nodeId: existing.id, ply: nextPly };
          lastNode = existing;
        } else {
          if (nodes.length >= MAX_PGN_NODES) {
            if (!nodeLimitWarned) {
              warnings.push(`PGN truncated at maximum of ${MAX_PGN_NODES} moves.`);
              nodeLimitWarned = true;
            }
            return tokens.length;
          }
          const sort = childCountByParent.get(parentKey) ?? 0;
          childCountByParent.set(parentKey, sort + 1);
          nodeSeq++;

          const node: RepertoireNode = {
            id: `${repertoireId}-n${nodeSeq}`,
            repertoireId,
            parentId: cursor.nodeId,
            parentPositionKey: parentPosKey,
            positionKey: positionKey(nextFen),
            san: moveResult.san,
            uci,
            ply: nextPly,
            isUserMove: moveResult.color === userColor,
            sort,
            ...(inlineNag ? { nags: [inlineNag] } : {}),
          };

          nodes.push(node);
          existingByParentAndUci.set(dedupeKey, node);

          prevCursor = { ...cursor };
          cursor = { fen: nextFen, nodeId: node.id, ply: nextPly };
          lastNode = node;
        }

        idx++;
      }

      return idx;
    };

    parseBranch(0, rootCursor);
  }

  const conflicts = detectRepertoireConflicts(nodes);

  return { headers, nodes, conflicts, warnings };
}

/**
 * Removes conflicting user moves (and all of their descendants) according to a
 * positionKey -> keepUci selection map, preserving the remaining nodes in order.
 */
export function pruneConflictingMoves(
  nodes: RepertoireNode[],
  keepUciByPositionKey: Record<string, string>,
): RepertoireNode[] {
  const childrenByParent = new Map<string, string[]>();
  for (const node of nodes) {
    if (!node.parentId) continue;
    const list = childrenByParent.get(node.parentId) ?? [];
    list.push(node.id);
    childrenByParent.set(node.parentId, list);
  }

  const removedIds = new Set<string>();
  const stack: string[] = [];

  for (const node of nodes) {
    if (!node.isUserMove) continue;
    const keepUci = keepUciByPositionKey[node.parentPositionKey];
    if (keepUci !== undefined && node.uci !== keepUci) {
      stack.push(node.id);
    }
  }

  while (stack.length > 0) {
    const id = stack.pop()!;
    if (removedIds.has(id)) continue;
    removedIds.add(id);
    const children = childrenByParent.get(id);
    if (children) {
      for (const childId of children) {
        stack.push(childId);
      }
    }
  }

  return nodes.filter((n) => !removedIds.has(n.id));
}

/**
 * Flags any position inside a repertoire that asks the user to remember
 * two different moves (a repertoire conflict).
 */
export function detectRepertoireConflicts(nodes: RepertoireNode[]): RepertoireConflict[] {
  const byPosition = new Map<string, Map<string, { san: string; uci: string; nodeId: string }>>();

  for (const node of nodes) {
    if (!node.isUserMove) continue;
    let moveMap = byPosition.get(node.parentPositionKey);
    if (!moveMap) {
      moveMap = new Map();
      byPosition.set(node.parentPositionKey, moveMap);
    }
    if (!moveMap.has(node.uci)) {
      moveMap.set(node.uci, { san: node.san, uci: node.uci, nodeId: node.id });
    }
  }

  const conflicts: RepertoireConflict[] = [];
  for (const [posKey, moveMap] of byPosition.entries()) {
    if (moveMap.size > 1) {
      conflicts.push({
        positionKey: posKey,
        moves: Array.from(moveMap.values()),
      });
    }
  }
  return conflicts;
}
