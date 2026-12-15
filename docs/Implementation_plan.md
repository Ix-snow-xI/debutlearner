Book-Sourced Chess Puzzles — Implementation Plan
Goal Description

Add a Puzzles feature to Chess Lab built around chess puzzle books (PDFs with board diagrams and answer keys at the back of the book). The work spans two cohesive parts:

In-App Puzzle Trainer:
Supports multi-move tactical sequences with opponent auto-reply, book-listed alternative moves, hints, reveal solution, and post-solve book explanations.
Uses Stockfish WASM fallback when a user plays a move not in the book's answer key: if Stockfish confirms the move is equally winning (within 50 cp or an alternate forced mate), the app accepts it without FSRS penalty and prompts the user to also find the book move (or click Count as Solved).
Uses Hybrid Book Order + FSRS: solve chapters sequentially in book order; attempting a puzzle lazily creates/updates a cardKind: 'puzzle' FSRS card (feeding reviewLog and daily streak) so missed/attempted puzzles enter a Due Reviews queue without flooding the queue with hundreds of unattempted puzzles on import.
Ships a small built-in starter pack in public/puzzles/ and supports in-app JSON pack import into IndexedDB (included in JSON Backup/Restore) for personal/copyrighted books.
Offline PDF-to-JSON Tooling (scripts/puzzles/):
validate.mjs (npm run validate-puzzles): validates any puzzle pack JSON against Zod schemas and verifies every FEN and every move in every solution line is legal via chess.js.
extract-pdf.mjs (npm run extract-puzzles): slices puzzle and answer pages from a book PDF, uses Gemini Vision/structured JSON extraction to reconstruct FENs and match answers, automatically self-checks each puzzle with chess.js (retrying misread diagrams with error feedback), and outputs a validated pack JSON plus a .flagged.json report for any puzzles needing manual review.
Architecture Overview
Proposed Changes
1. Schemas & Validation (src/core/validation/schemas.ts)
[MODIFY] schemas.ts
Extend CardKindSchema:
ts
export const CardKindSchema = z.enum(['opening', 'mistake', 'puzzle']);
Add puzzle schemas:
PuzzleMoveSchema: { uci?: string; san: string; altSans?: string[]; altUcis?: string[] } (supports SAN in raw packs, normalized to UCI + SAN during validation).
PuzzleRecordSchema:
id: string (${packId}:${number} or UUID)
packId: string
number: number (book puzzle number, e.g. 1..500)
chapter: string (e.g. "Chapter 1: Pins", default "General")
fen: string (full 6-field FEN)
positionKey: string (normalized key from positionKey(fen))
sideToMove: BoardColor
prompt: string (e.g. "White to move and win", "Mate in 2")
solutionUcis: string[] (main line alternating user/opponent moves, starting with user's move)
solutionSans: string[] (matching SAN notation for display)
altUcisByPly?: Record<string, string[]> (optional book-listed alternative user moves at a given ply index "0", "2", etc.)
explanation?: string (answer-key note from the book)
themes?: string[]
pageRef?: string (e.g. "p. 14 / ans p. 182")
status: 'unsolved' | 'solved' | 'failed' (book-order progress tracking)
lastAttemptedAt?: string
PuzzlePackSchema: { id, title, author?, description?, source: 'bundled' | 'imported', puzzleCount, chapters: string[], createdAt, updatedAt }
PuzzlePackFileSchema: portable JSON format accepted by both public/puzzles/*.json and the in-app importer (allows minimal authoring with fen + solution SAN array + optional alternatives, chapter, prompt, explanation, themes, pageRef).
Update BackupPayloadSchema:
Add optional puzzlePacks: z.array(PuzzlePackSchema).max(200).optional().default([]) and puzzles: z.array(PuzzleRecordSchema).max(50_000).optional().default([]) so existing version: 1 backups remain 100% compatible.
2. Core Puzzle Domain (src/core/puzzles/)

Pure TypeScript modules with zero React dependencies.

[NEW] puzzlePack.ts
validateAndNormalizePuzzlePack(raw: unknown, opts?: { source?: 'bundled' | 'imported' }):
Parses with PuzzlePackFileSchema.
For each puzzle:
Instantiates new Chess(puzzle.fen) to verify FEN validity and derive sideToMove and positionKey.
Walks solution moves in order via chess.move(...) (accepting either SAN or UCI), converting each into canonical { uci, san }.
Validates any alternatives at user plies (even indices 0, 2, 4...) against the exact board state at that ply.
Collects structured validation errors ({ puzzleNumber, pageRef, reason }) so both the CLI validator and the in-app importer can report exact failures.
makePuzzleCardKey(puzzle: PuzzleRecord): string:
Uses makeCardKey('puzzle', puzzle.positionKey, puzzle.solutionUcis[0]).
[NEW] puzzleSession.ts
Pure step-evaluation helper:
evaluatePuzzleMove(puzzle: PuzzleRecord, plyIndex: number, playedUci: string):
Checks playedUci === puzzle.solutionUcis[plyIndex] or inclusion in puzzle.altUcisByPly?.[String(plyIndex)].
Returns:
{ kind: 'solved' } when on the last move of the solution.
{ kind: 'advance', replyUci: string, nextPlyIndex: number } when an opponent auto-reply follows (and marks solved if the opponent reply is the final ply).
{ kind: 'book-alternate-solved' } if user played a book-listed alternate move that branches off the main line.
{ kind: 'non-book' } when the move is not in the book's answer key.
Stockfish alternate-move verifier:
checkAlternateMoveWithEngine(engine: EngineEvaluator, fen: string, bookUci: string, playedUci: string, opts?: { depth?: number; thresholdCp?: number }):
Evaluates fen with multiPv: 4, depth: opts?.depth ?? 12.
If playedUci is in the MultiPV lines and either (a) forces mate (scoreCp >= 9000) or (b) is within thresholdCp (default 50cp) of the top/book move, returns { isValidAlternate: true, playedScoreCp, bookScoreCp }.
If playedUci was not in top-4 MultiPV (rare), evaluates the position after playedUci (negating opponent's score) and compares against the position after bookUci so the verdict is always accurate.
3. Local Storage (src/data/local/db.ts)
[MODIFY] db.ts
Upgrade ChessLabDB with Dexie this.version(2).stores(...):
ts
puzzlePacks: 'id, source, updatedAt',
puzzles: 'id, packId, [packId+chapter], [packId+number], positionKey',
Add functions:
ensureStarterPuzzlesSeeded(): fetches /puzzles/starter-tactics.json once if meta['starterPuzzlesSeeded'] !== '1' and imports it as source: 'bundled'. Gracefully no-ops if offline on first load without breaking app boot.
importPuzzlePackJson(rawJson: string, source?: 'bundled' | 'imported'): size-checked (MAX_BACKUP_BYTES), parsed with safeJsonParse + validateAndNormalizePuzzlePack, stored transactionally in puzzlePacks and puzzles.
deletePuzzlePack(packId: string): removes the pack and its puzzles.
recordPuzzleOutcome(puzzle: PuzzleRecord, params: { solvedCleanly: boolean; rating: ReviewRating; durationMs: number }):
Updates puzzle.status ('solved' or 'failed') and lastAttemptedAt.
Lazily creates the CardRecord (cardKind: 'puzzle') if it doesn't exist yet, then schedules via scheduleReview, appends to reviewLog, and updates daily streak (reusing the exact same FSRS + streak logic as recordCardReview).
Update exportBackupJson() and importBackupJson() to include puzzlePacks and puzzles.
4. Bundled Starter Pack (public/puzzles/starter-tactics.json)
[NEW] starter-tactics.json
8–10 classic, public-domain multi-move tactical puzzles split across 2 chapters ("Chapter 1: Mate in 2", "Chapter 2: Tactical Motifs"), each with prompt, multi-move solution, and short explanation, verified with npm run validate-puzzles.
5. Puzzles UI (src/features/puzzles/ & src/App.tsx)
[NEW] PuzzlesView.tsx
Top / Filter Controls:
Book / Pack selector + Import JSON Pack button (<input type="file" accept=".json">) + Delete Pack button.
Mode toggle: Book Order vs Due Reviews (FSRS) (with live due count badge).
Chapter selector + status filter (All / Unsolved / Failed / Solved) in Book Order mode.
Progress bar showing solved / total for the active pack/chapter.
Board & Solving Stage:
Reuses ChessBoard (orientation = puzzle.sideToMove).
Header showing #number · Chapter · Prompt (e.g. #12 · Pins · White to move and win) and optional pageRef.
On user move:
If book move: plays move, sound feedback, auto-replies opponent move after ~250ms, and continues until solved.
If non-book move: lazily instantiates StockfishWorkerEngine (kept in a ref and terminated on unmount) to check if it's a valid alternate.
While checking: subtle status pill "Checking alternate with Stockfish...".
If valid alternate: resets board to the branch position with no FSRS penalty, shows emerald/amber banner "Valid alternate! Try finding the book move, or click Count as Solved".
If genuinely wrong: shakes/reverts move, marks attempt as having erred (Again rating for FSRS), and offers Hint (draws arrow for expected move) or Show Solution.
Post-Solve Panel:
Shows book's explanation, full clickable move list to step through the solution line, Hard / Easy FSRS override buttons (matching DrillView), and Next Puzzle button (Enter shortcut).
[MODIFY] App.tsx
Extend type Section = 'openings' | 'mistakes' | 'puzzles'.
Call ensureStarterPuzzlesSeeded() alongside ensureSeeded().
Add Puzzles button in the sidebar navigation (using Puzzle icon from lucide-react) with live due puzzle count badge.
Render <PuzzlesView /> when section === 'puzzles'.
6. Offline PDF-to-JSON Tooling (scripts/puzzles/)
[NEW] validate.mjs
Standalone Node ESM script (npm run validate-puzzles -- <file.json>).
Validates the JSON pack with Zod + chess.js (legal FEN, legal side-to-move, every move in solution and alternatives strictly legal).
Prints a concise pass summary (✓ 120/120 puzzles valid) or a line-by-line error table with puzzle number, pageRef, and exact chess.js failure, exiting with code 1 on any error.
[NEW] extract-pdf.mjs
Standalone Node ESM CLI (npm run extract-puzzles -- --pdf <book.pdf> --title "<Book Title>" --puzzles <page-range> --answers <page-range> --out <pack.json>).
Uses pdftoppm (Poppler) to render specified puzzle pages (and answer pages if scanned) to PNGs in a temp directory, and pdftotext to extract answer-key text when selectable.
Calls the Gemini API (GEMINI_API_KEY env var, via native fetch — zero new runtime dependencies required!) with structured JSON output to:
Parse answer-key pages into { number, chapter?, solution[], explanation?, pageRef }.
Reconstruct FENs + prompts from each puzzle page's board diagrams.
Join diagrams and answers by puzzle number.
Automatic chess.js Self-Check & Retry Loop:
Validates each joined puzzle with chess.js.
If a puzzle fails (e.g., misread bishop/pawn or wrong castling/side-to-move makes the first answer move illegal), sends that single page image + the exact error ("Answer move Qxh7+ is illegal from extracted FEN <fen>") back to Gemini Vision up to 2 times to self-correct.
Writes all verified puzzles to --out <pack.json> and writes any still-failing puzzles to <out>.flagged.json for manual inspection, guaranteeing zero broken puzzles enter Chess Lab.
[MODIFY] package.json
Add scripts:
"validate-puzzles": "node scripts/puzzles/validate.mjs"
"extract-puzzles": "node scripts/puzzles/extract-pdf.mjs"
Verification Plan
Automated Tests
New Unit Test Suite (tests/unit/puzzles.test.ts):
validateAndNormalizePuzzlePack: valid packs, illegal FEN rejection, illegal SAN move rejection, alternative move validation, SAN→UCI normalization.
evaluatePuzzleMove: single-move, multi-move with opponent auto-reply, book alternative acceptance, non-book move detection.
checkAlternateMoveWithEngine: mocked EngineEvaluator covering forced mate alternate, within-50cp alternate, and genuinely losing blunder.
Run via: npm test
CLI Validator Check:
npm run validate-puzzles -- public/puzzles/starter-tactics.json
TypeScript + Production Build:
npm run build
Playwright E2E:
Add a Puzzles smoke flow in tests/e2e/flows.spec.ts (open Puzzles tab, solve a starter puzzle, verify progress increments, import a valid JSON pack).
Run via: npm run test:e2e
Manual Verification
Open the Puzzles tab, play through a multi-move starter puzzle in Book Order, verify opponent auto-replies and post-solve book explanation appear.
Play a valid non-book alternate move (or a forced mate alternate) and verify the Stockfish fallback banner appears without penalizing the puzzle, with Count as Solved working cleanly.
Fail a puzzle, switch to Due Reviews (FSRS), verify it appears in the due queue and increments the daily streak on review.
Export and restore a JSON backup to confirm imported puzzle packs and progress survive round-trip.
Once approved, run npm run extract-puzzles on your first provided PDF book to verify the extraction + chess.js self-check pipeline end-to-end.