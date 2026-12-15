# Project Roadmap — Book-Sourced Chess Puzzles

## Tasks

### Phase 1 — Schemas & Core Puzzle Domain
- [x] **T01 — Extend Zod schemas for puzzles and backup payload**
  - Files: `src/core/validation/schemas.ts`, `src/core/validation/security.ts`
  - Spec: Add `'puzzle'` to `CardKindSchema`. Add `PuzzleMoveSchema` (`{ uci?, san, altSans?, altUcis? }`), `PuzzleRecordSchema` (`id`, `packId`, `number`, `chapter`, `fen`, `positionKey`, `sideToMove`, `prompt`, `solutionUcis`, `solutionSans`, `altUcisByPly?`, `explanation?`, `themes?`, `pageRef?`, `status: 'unsolved' | 'solved' | 'failed'`, `lastAttemptedAt?`), `PuzzlePackSchema` (`id`, `title`, `author?`, `description?`, `source: 'bundled' | 'imported'`, `puzzleCount`, `chapters`, `createdAt`, `updatedAt`), and `PuzzlePackFileSchema` (portable JSON format). Update `BackupPayloadSchema` with optional `puzzlePacks` (max 200, default `[]`) and `puzzles` (max 50_000, default `[]`) so v1 backups remain 100% compatible. Enforce strict string/array bounds matching `security.ts`.
  - Done: `npm run build` and `npm test` pass with new schemas exported and typed.

- [x] **T02 — Implement core puzzle pack validator and session evaluator**
  - Files: `src/core/puzzles/puzzlePack.ts`, `src/core/puzzles/puzzleSession.ts`, `src/core/engine/stockfishWorker.ts`, `src/core/chess/positionKey.ts`, `src/core/scheduler/fsrs.ts`, `tests/unit/puzzles.test.ts`
  - Spec: Create pure-TS `src/core/puzzles/puzzlePack.ts` (`validateAndNormalizePuzzlePack(raw, opts?)` returning normalized pack + puzzles or structured errors `{ puzzleNumber, pageRef, reason }`, validating FENs and walking solution + even-ply alternatives with `chess.js`; `makePuzzleCardKey(puzzle)` using `makeCardKey('puzzle', puzzle.positionKey, puzzle.solutionUcis[0])`) and `src/core/puzzles/puzzleSession.ts` (`evaluatePuzzleMove(puzzle, plyIndex, playedUci)` returning `'solved' | 'advance' | 'book-alternate-solved' | 'non-book'`; `checkAlternateMoveWithEngine(engine, fen, bookUci, playedUci, opts?)` evaluating `multiPv: 4, depth: 12`, accepting forced mate `scoreCp >= 9000` or within `thresholdCp` 50cp, and falling back to evaluating post-`playedUci` vs post-`bookUci` if not in top-4). Add `tests/unit/puzzles.test.ts` covering pack validation, `evaluatePuzzleMove`, and mocked `EngineEvaluator` cases.
  - Done: `npm test` passes all unit tests including `tests/unit/puzzles.test.ts`.

### Phase 2 — Local Storage & Bundled Starter Pack
- [x] **T03 — Upgrade Dexie DB for puzzle packs, FSRS outcomes, and backup**
  - Files: `src/data/local/db.ts`, `src/core/puzzles/puzzlePack.ts`, `src/core/validation/schemas.ts`
  - Spec: Upgrade `ChessLabDB` with `this.version(2).stores({ puzzlePacks: 'id, source, updatedAt', puzzles: 'id, packId, [packId+chapter], [packId+number], positionKey' })`. Implement `ensureStarterPuzzlesSeeded()` (fetches `/puzzles/starter-tactics.json` once if `meta['starterPuzzlesSeeded'] !== '1'`, gracefully no-ops offline), `importPuzzlePackJson(rawJson, source?)` (size-checked with `MAX_BACKUP_BYTES`, `safeJsonParse`, `validateAndNormalizePuzzlePack`, transactional Dexie write), `deletePuzzlePack(packId)`, and `recordPuzzleOutcome(puzzle, { solvedCleanly, rating, durationMs })` (updates puzzle `status` + `lastAttemptedAt`, lazily creates `cardKind: 'puzzle'` `CardRecord`, schedules via `scheduleReview`, appends `reviewLog`, updates daily streak). Include `puzzlePacks` and `puzzles` in `exportBackupJson()` and `importBackupJson()`.
  - Done: `npm run build` and `npm test` pass cleanly.

- [x] **T04 — Add starter puzzle pack and CLI puzzle validator**
  - Files: `public/puzzles/starter-tactics.json`, `scripts/puzzles/validate.mjs`, `package.json`, `src/core/puzzles/puzzlePack.ts`
  - Spec: Create standalone Node ESM script `scripts/puzzles/validate.mjs` validating any puzzle pack JSON against Zod + `chess.js` (legal FEN, side-to-move, every solution and alternative move legal), printing pass summary (`✓ N/N puzzles valid`) or line-by-line error table and exiting 1 on error. Add `"validate-puzzles": "node scripts/puzzles/validate.mjs"` to `package.json`. Create `public/puzzles/starter-tactics.json` with 8–10 classic public-domain multi-move tactical puzzles across 2 chapters (`Chapter 1: Mate in 2`, `Chapter 2: Tactical Motifs`), each with prompt, multi-move solution, and short explanation.
  - Done: `npm run validate-puzzles -- public/puzzles/starter-tactics.json` exits 0 and reports all starter puzzles valid.

### Phase 3 — Puzzles UI, Offline Extractor & E2E
- [x] **T05 — Build PuzzlesView UI and wire into App sidebar**
  - Files: `src/features/puzzles/PuzzlesView.tsx`, `src/App.tsx`, `src/components/ChessBoard.tsx`, `src/features/openings/DrillView.tsx`, `src/data/local/db.ts`
  - Spec: Create `src/features/puzzles/PuzzlesView.tsx` with pack selector, Import JSON Pack (`<input type="file" accept=".json">`), Delete Pack button, Book Order vs Due Reviews (FSRS) mode toggle with due count badge, chapter selector, status filter (`All | Unsolved | Failed | Solved`), and progress bar. Render `ChessBoard` (`orientation = puzzle.sideToMove`) with `#number · Chapter · Prompt` header and optional `pageRef`. Play ~250ms opponent auto-reply on book moves; on non-book moves lazily instantiate `StockfishWorkerEngine` (ref-held, terminated on unmount) showing `"Checking alternate with Stockfish..."`, valid-alternate banner with `"Count as Solved"`, or wrong-move revert (`Again` FSRS) + `Hint` arrow + `Show Solution`. Show post-solve panel with book explanation, clickable solution move list, `Hard`/`Easy` FSRS overrides, and `Next Puzzle` (`Enter`). Update `src/App.tsx` to add `'puzzles'` to `Section`, call `ensureStarterPuzzlesSeeded()`, add sidebar `Puzzles` button (`Puzzle` icon) with live due count badge, and render `<PuzzlesView />`.
  - Done: `npm run build` and `npm test` pass with Puzzles tab wired and typechecked.

- [x] **T06 — Add offline PDF-to-JSON extraction CLI**
  - Files: `scripts/puzzles/extract-pdf.mjs`, `package.json`, `scripts/puzzles/validate.mjs`
  - Spec: Create standalone Node ESM CLI `scripts/puzzles/extract-pdf.mjs` accepting `--pdf`, `--title`, `--puzzles`, `--answers`, `--out`. Uses `pdftoppm` to render puzzle/answer pages to PNGs in a temp dir and `pdftotext` for selectable answer-key text. Calls Gemini API (`GEMINI_API_KEY` env var via native `fetch`) with structured JSON output to parse answer keys, reconstruct FENs + prompts from diagram PNGs, join by puzzle number, run `chess.js` self-check with up to 2 error-feedback retries per failing puzzle, write verified puzzles to `--out` and still-failing puzzles to `<out>.flagged.json`. Add `"extract-puzzles": "node scripts/puzzles/extract-pdf.mjs"` to `package.json`.
  - Done: `node --check scripts/puzzles/extract-pdf.mjs` and `npm run build` pass.

- [x] **T07 — Add Playwright E2E smoke test for Puzzles**
  - Files: `tests/e2e/flows.spec.ts`, `src/features/puzzles/PuzzlesView.tsx`, `src/App.tsx`
  - Spec: Add a Puzzles smoke flow in `tests/e2e/flows.spec.ts` (open Puzzles tab, solve a starter puzzle, verify progress increments, import a valid JSON pack). Run `npm run test:e2e` and verify all E2E tests pass.
  - Done: `npm run test:e2e` and `bash scripts/verify.sh` pass.
