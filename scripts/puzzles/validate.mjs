#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Chess } from 'chess.js';
import { z } from 'zod';

const MAX_PUZZLE_PACK_BYTES = 5 * 1024 * 1024;
const MAX_COMMENT_LENGTH = 4_000;
const FORBIDDEN_JSON_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const SAFE_UCI_FEN_RE =
  /^[pnbrqkPNBRQK1-8/]{15,71} [wb] (?:-|K?Q?k?q?) (?:-|[a-h][36]) \d{1,4} \d{1,4}$/;

function isSafeUciFen(fen) {
  const trimmed = fen.trim();
  return (
    trimmed.length > 0 &&
    trimmed.length <= 128 &&
    !/[\r\n\0]/.test(trimmed) &&
    SAFE_UCI_FEN_RE.test(trimmed)
  );
}

function safeJsonParse(raw) {
  return JSON.parse(raw, (key, value) => {
    if (FORBIDDEN_JSON_KEYS.has(key)) {
      throw new Error(`Disallowed JSON key "${key}".`);
    }
    return value;
  });
}

const UciMoveSchema = z.string().regex(/^[a-h][1-8][a-h][1-8][qrbn]?$/);
const SanMoveSchema = z.string().min(1).max(20);
const SafeFenSchema = z
  .string()
  .min(1)
  .max(128)
  .refine(isSafeUciFen, 'Invalid or unsafe FEN');

const PuzzleMoveSchema = z.object({
  uci: UciMoveSchema.optional(),
  san: SanMoveSchema,
  altSans: z.array(SanMoveSchema).max(32).optional(),
  altUcis: z.array(UciMoveSchema).max(32).optional(),
});

const PuzzleDifficultySchema = z.enum(['easy', 'medium', 'hard']);

const PuzzlePackFilePuzzleSchema = z.object({
  id: z.string().min(1).max(128).optional(),
  number: z.number().int().positive().max(100_000).optional(),
  chapter: z.string().min(1).max(200).optional(),
  difficulty: PuzzleDifficultySchema.optional(),
  fen: SafeFenSchema,
  prompt: z.string().min(1).max(1000).optional(),
  moves: z.array(PuzzleMoveSchema).min(1).max(64),
  explanation: z.string().max(MAX_COMMENT_LENGTH).optional(),
  themes: z.array(z.string().min(1).max(64)).max(32).optional(),
  pageRef: z.string().min(1).max(64).optional(),
});

const PuzzlePackFileSchema = z.object({
  version: z.literal(1).default(1),
  id: z.string().min(1).max(128).optional(),
  title: z.string().min(1).max(200),
  author: z.string().min(1).max(200).optional(),
  description: z.string().max(2000).optional(),
  chapters: z.array(z.string().min(1).max(200)).max(500).optional(),
  puzzles: z.array(PuzzlePackFilePuzzleSchema).min(1).max(50_000),
});

function extractRawMeta(raw, idx) {
  if (raw && typeof raw === 'object' && Array.isArray(raw.puzzles)) {
    const item = raw.puzzles[idx];
    if (item && typeof item === 'object') {
      const puzzleNumber =
        typeof item.number === 'number' && Number.isInteger(item.number) && item.number > 0
          ? item.number
          : idx + 1;
      const pageRef = typeof item.pageRef === 'string' && item.pageRef ? item.pageRef : undefined;
      return { puzzleNumber, pageRef };
    }
  }
  return { puzzleNumber: idx + 1, pageRef: undefined };
}

function tryMoveUci(fen, uci) {
  const normalized = uci.trim().toLowerCase();
  const from = normalized.slice(0, 2);
  const to = normalized.slice(2, 4);
  const promotion = normalized.slice(4, 5) || undefined;
  const chess = new Chess(fen);
  try {
    const mv = chess.move({ from, to, promotion });
    return mv ? `${mv.from}${mv.to}${mv.promotion ?? ''}` : null;
  } catch {
    return null;
  }
}

function tryMoveSan(fen, san) {
  const chess = new Chess(fen);
  try {
    const mv = chess.move(san);
    return mv ? `${mv.from}${mv.to}${mv.promotion ?? ''}` : null;
  } catch {
    return null;
  }
}

function checkPromptSideToMove(prompt, turn) {
  if (!prompt) return null;
  const mentionsWhite = /\bwhite to move\b/i.test(prompt);
  const mentionsBlack = /\bblack to move\b/i.test(prompt);
  if (mentionsWhite && !mentionsBlack && turn !== 'w') {
    return 'Prompt states White to move, but FEN side-to-move is Black (b).';
  }
  if (mentionsBlack && !mentionsWhite && turn !== 'b') {
    return 'Prompt states Black to move, but FEN side-to-move is White (w).';
  }
  return null;
}

function validateChessPuzzle(puzzle, puzzleNumber) {
  const pageRef = puzzle.pageRef;
  let chess;
  try {
    chess = new Chess(puzzle.fen);
  } catch (err) {
    return {
      ok: false,
      error: {
        puzzleNumber,
        pageRef,
        reason: err instanceof Error ? `Invalid FEN: ${err.message}` : 'Invalid FEN.',
      },
    };
  }

  const turn = chess.turn();
  if (turn !== 'w' && turn !== 'b') {
    return {
      ok: false,
      error: { puzzleNumber, pageRef, reason: `Invalid side-to-move "${turn}".` },
    };
  }

  const sideMismatch = checkPromptSideToMove(puzzle.prompt, turn);
  if (sideMismatch) {
    return { ok: false, error: { puzzleNumber, pageRef, reason: sideMismatch } };
  }

  const normalizedMoves = [];
  for (let ply = 0; ply < puzzle.moves.length; ply++) {
    const moveSpec = puzzle.moves[ply];
    const currentFen = chess.fen();

    let mainMove = null;
    try {
      mainMove = chess.move(moveSpec.san);
    } catch {
      mainMove = null;
    }

    if (!mainMove) {
      return {
        ok: false,
        error: {
          puzzleNumber,
          pageRef,
          reason: `Illegal SAN move "${moveSpec.san}" at ply ${ply + 1}.`,
        },
      };
    }

    const mainUci = `${mainMove.from}${mainMove.to}${mainMove.promotion ?? ''}`;
    if (moveSpec.uci && moveSpec.uci !== mainUci) {
      return {
        ok: false,
        error: {
          puzzleNumber,
          pageRef,
          reason: `Move UCI "${moveSpec.uci}" does not match SAN "${moveSpec.san}" (${mainUci}) at ply ${ply + 1}.`,
        },
      };
    }

    for (const altUci of moveSpec.altUcis ?? []) {
      if (!tryMoveUci(currentFen, altUci)) {
        return {
          ok: false,
          error: {
            puzzleNumber,
            pageRef,
            reason: `Illegal alternate UCI move "${altUci}" at ply ${ply + 1}.`,
          },
        };
      }
    }

    for (const altSan of moveSpec.altSans ?? []) {
      if (!tryMoveSan(currentFen, altSan)) {
        return {
          ok: false,
          error: {
            puzzleNumber,
            pageRef,
            reason: `Illegal alternate SAN move "${altSan}" at ply ${ply + 1}.`,
          },
        };
      }
    }

    normalizedMoves.push({
      ...moveSpec,
      san: mainMove.san,
      uci: moveSpec.uci ?? mainUci,
    });
  }

  return {
    ok: true,
    puzzle: {
      ...puzzle,
      moves: normalizedMoves,
    },
  };
}

export function validatePuzzleCandidate(rawPuzzle, fallbackNumber = 1) {
  const parsed = PuzzlePackFilePuzzleSchema.safeParse(rawPuzzle);
  const puzzleNumber =
    rawPuzzle &&
    typeof rawPuzzle === 'object' &&
    typeof rawPuzzle.number === 'number' &&
    Number.isInteger(rawPuzzle.number) &&
    rawPuzzle.number > 0
      ? rawPuzzle.number
      : fallbackNumber;
  const pageRef =
    rawPuzzle && typeof rawPuzzle === 'object' && typeof rawPuzzle.pageRef === 'string'
      ? rawPuzzle.pageRef
      : undefined;

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    const subPath = firstIssue ? firstIssue.path.join('.') : '';
    const msg = firstIssue ? firstIssue.message : 'Invalid puzzle schema';
    return {
      ok: false,
      error: {
        puzzleNumber,
        pageRef,
        reason: subPath ? `${subPath}: ${msg}` : msg,
      },
    };
  }

  return validateChessPuzzle(parsed.data, parsed.data.number ?? puzzleNumber);
}

export function validatePack(raw) {
  const parsed = PuzzlePackFileSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      total: Array.isArray(raw?.puzzles) ? raw.puzzles.length : 0,
      errors: parsed.error.issues.map((issue) => {
        if (issue.path[0] === 'puzzles' && typeof issue.path[1] === 'number') {
          const meta = extractRawMeta(raw, issue.path[1]);
          const subPath = issue.path.slice(2).join('.');
          return {
            puzzleNumber: meta.puzzleNumber,
            pageRef: meta.pageRef,
            reason: subPath ? `${subPath}: ${issue.message}` : issue.message,
          };
        }
        const fieldPath = issue.path.join('.');
        return {
          puzzleNumber: 0,
          pageRef: undefined,
          reason: fieldPath ? `${fieldPath}: ${issue.message}` : issue.message,
        };
      }),
    };
  }

  const file = parsed.data;
  const errors = [];

  for (let i = 0; i < file.puzzles.length; i++) {
    const puzzle = file.puzzles[i];
    const result = validateChessPuzzle(puzzle, puzzle.number ?? i + 1);
    if (!result.ok) {
      errors.push(result.error);
    }
  }

  if (errors.length > 0) {
    return { ok: false, total: file.puzzles.length, errors };
  }
  return { ok: true, total: file.puzzles.length, errors: [] };
}

function printErrorTable(filePath, errors) {
  console.error(`✗ Validation failed for ${filePath}`);
  const rows = errors.map((e) => ({
    puzzle: e.puzzleNumber > 0 ? `#${e.puzzleNumber}` : 'Pack',
    page: e.pageRef ?? '-',
    reason: e.reason,
  }));
  const pWidth = Math.max(6, ...rows.map((r) => r.puzzle.length));
  const pgWidth = Math.max(4, ...rows.map((r) => r.page.length));
  console.error(`${'Puzzle'.padEnd(pWidth)} | ${'Page'.padEnd(pgWidth)} | Reason`);
  console.error(`${'-'.repeat(pWidth)}-+-${'-'.repeat(pgWidth)}-+--------`);
  for (const r of rows) {
    console.error(`${r.puzzle.padEnd(pWidth)} | ${r.page.padEnd(pgWidth)} | ${r.reason}`);
  }
}

function main() {
  const args = process.argv.slice(2).filter((arg) => arg !== '--');
  if (args.length === 0) {
    console.error('Usage: node scripts/puzzles/validate.mjs <puzzle-pack.json> [...]');
    process.exit(1);
  }

  let hasError = false;
  for (const target of args) {
    const resolved = path.resolve(process.cwd(), target);
    let stat;
    try {
      stat = fs.statSync(resolved);
    } catch {
      console.error(`✗ File not found: ${target}`);
      hasError = true;
      continue;
    }

    if (stat.size > MAX_PUZZLE_PACK_BYTES) {
      console.error(`✗ File exceeds ${MAX_PUZZLE_PACK_BYTES} byte limit: ${target}`);
      hasError = true;
      continue;
    }

    let parsedJson;
    try {
      const rawText = fs.readFileSync(resolved, 'utf8');
      parsedJson = safeJsonParse(rawText);
    } catch (err) {
      console.error(
        `✗ Invalid JSON in ${target}: ${err instanceof Error ? err.message : String(err)}`,
      );
      hasError = true;
      continue;
    }

    const result = validatePack(parsedJson);
    if (result.ok) {
      console.log(`✓ ${result.total}/${result.total} puzzles valid (${target})`);
    } else {
      printErrorTable(target, result.errors);
      hasError = true;
    }
  }

  if (hasError) {
    process.exit(1);
  }
}

export { safeJsonParse, isSafeUciFen, PuzzlePackFileSchema, PuzzlePackFilePuzzleSchema };

const isMain =
  Boolean(process.argv[1]) && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  main();
}
