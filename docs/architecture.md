# Chess Lab — Architecture & Roadmap (v3)

*Local-first, drill-first, zero-backend v1 chess opening and mistake trainer.*

This v3 architecture refines v2 after a structured design review. It eliminates premature backend and commodity-puzzle scope so the core learning loop ships fast and stays maintainable for a small group of friends.

## 1. What Changed from v2 → v3

| Topic | v2 | v3 (Finalized) | Why |
| :--- | :--- | :--- | :--- |
| **Core wedge** | Openings + 50k Puzzles + Mistake Loop | **Openings + Guided Lessons + FSRS Drill** first; **Game Mistake Loop** second; Puzzle DB dropped | Lichess already provides free, rating-calibrated, themed puzzles. Duplicating a 50k puzzle DB steals weeks from the real gap. |
| **Backend & Auth** | Supabase Auth + invites + RLS + sync at M3 | **Zero backend for v1** (static JSON courses in repo + local Dexie + 1-click JSON backup/restore) | Supabase free tier pauses after 7 days of inactivity; auth/RLS/sync is 30–40% of total scope for a handful of friends. Append-only `review_log` keeps Supabase plug-and-play later. |
| **Content starter** | 5 openings from scratch / AI drafts | **2 starter openings (1 White, 1 Black)** imported from annotated Lichess Studies/PGNs + lightweight in-app note/exercise editor | Content is the #1 survival risk. Starting with 2 well-explained openings avoids burnout. |
| **Cards schema bug** | PK `(user_id, position_key, expected_uci)` with single `repertoire_id` FK | Drop `repertoire_id` from `cards`; add `card_kind` (`opening` \| `mistake`) and `accepted_ucis[]` | Two repertoires transposing into the same position share one card; mistake cards can accept any MultiPV move within 50cp. |
| **Drill UX** | Unspecified | **Hybrid line-walk** (~250ms auto-replay from opening root to first due card, plus flashcard-jump toggle) + **auto-graded FSRS** | Preserves move-order feel like Chessly without tedious manual re-entry of mastered setup moves or clicking Anki buttons after every move. |
| **Device priority** | Mobile-first PWA | **Desktop-first web app** (large board + side panel + keyboard shortcuts); mobile usable; PWA deferred to polish | Matches primary study device and keeps Milestone 0 lean. |
| **Gamification** | XP, levels, streaks, achievements | **Dark-first Chessly-inspired UI**: course progress bars, daily due counter, simple streak only | Keeps motivation high without clutter or throwaway badge logic. |

---

## 2. Technology Stack

| Layer | Choice | Role |
| :--- | :--- | :--- |
| Frontend | React + TypeScript | Interactive training views with strict shared domain types |
| Build tool | Vite | Fast dev server and static production builds (no SSR needed) |
| Styling | Tailwind CSS + `lucide-react` | Dark-first Chessly-inspired layout, clean typography, responsive fallback |
| Chessboard | `chessground` (thin React wrapper) | Lichess-grade drag/click, animations, arrows (`autoShapes`), highlights |
| Chess rules | `chess.js` | Legal moves, FEN, SAN/UCI conversion, en passant verification |
| Spaced repetition | `ts-fsrs` | Modern FSRS scheduler with deterministic replay from `review_log` |
| Local database | `dexie` + `dexie-react-hooks` | IndexedDB source of truth for repertoires, nodes, cards, and review log |
| Validation | `zod` | Runtime validation for imported PGNs, JSON courses, and backup files |
| Engine (M2) | Stockfish WASM (single-threaded lite, Web Worker) | Local blunder scanning for imported Chess.com / Lichess games |
| Testing | Vitest | Fast unit tests for `src/core/` (zero DOM / zero React) |
| Hosting | Static hosting (Cloudflare Pages / Netlify / Vercel) | Free, instant deploys; zero server maintenance |

---

## 3. System Architecture

```text
+-------------------------------- Browser --------------------------------+
|                                                                         |
|  UI Shell (Desktop-first dark UI; mobile usable)                        |
|    Sidebar (Openings, Due count, Streak, Import, Backup)                |
|    Main Stage: Lesson Mode | Drill Mode | (M1 Editor) | (M2 Mistakes)   |
|                                  |                                      |
|  Core Domain (src/core/ — pure TypeScript, zero React, 100% unit-tested)|
|    - chess/positionKey.ts   (normalized FEN with legal-EP check)        |
|    - chess/pgnImport.ts     (tree parser, [%cal]/[%csl], conflict check)|
|    - scheduler/fsrs.ts      (ts-fsrs wrapper + replayReviewLog)         |
|    - validation/schemas.ts  (Zod schemas)                               |
|                                  |                                      |
|  Local Data (src/data/local/ — Dexie / IndexedDB)                       |
|    Tables: repertoires, nodes, cards, reviewLog, meta                   |
|    Static seed courses bundled in repo -> loaded on first run           |
|    1-click JSON export/import for backup & device transfer              |
|                                                                         |
|  [M2] Stockfish Web Worker (single-threaded lite WASM, local only)      |
|  [M3 optional] Background Sync Worker -> Supabase (append-only log)     |
+-------------------------------------------------------------------------+
```

### Architectural Principles

1. **Content is data, not components.** Openings and lessons are normalized JSON trees imported from PGN/Lichess Studies, validated by Zod.
2. **Core logic has zero React.** Position keys, PGN parsing, conflict detection, and FSRS replay live in `src/core/` and run in Vitest without a browser.
3. **Position-keyed cards.** Cards belong to a normalized board position + expected move, never a tree node ID. Transposing lines automatically share one card.
4. **Append-only review history.** Every drill answer appends an immutable `ReviewEvent` (with client UUID). Card FSRS state is a cached projection rebuildable by replaying `reviewLog`.
5. **Local-first, zero-backend v1.** All study sessions work instantaneously offline in IndexedDB. Cloud sync can be added later without changing the core data model.

---

## 4. Core Data Model

### 4.1 Position Key (`positionKey`)

```ts
// Normalized FEN: "<piece_placement> <side_to_move> <castling> <legal_ep>"
// Halfmove clock and fullmove number are dropped.
// En passant square is kept ONLY if a legal en passant capture exists in the position;
// otherwise normalized to '-'.
```

Why this matters: `chess.js` emits an en passant target square whenever a pawn advances two squares, even if no enemy pawn can legally capture it. Normalizing fake en passant squares guarantees that transpositions reached by different move orders always produce the exact same key.

### 4.2 Local Tables (Dexie / IndexedDB)

- **`repertoires`**: `id`, `title`, `color` (`'w' | 'b'`), `description`, `source` (`'bundled' | 'imported' | 'custom'`), `createdAt`, `updatedAt`.
- **`nodes`**: `id`, `repertoireId`, `parentId`, `positionKey` (position *after* move), `parentPositionKey` (position *before* move), `san`, `uci`, `isUserMove`, `comment?`, `nags?`, `arrows?`, `highlights?`, `exercise?`, `sort`.
- **`cards`**:
  - Primary key: `cardKey` = `${cardKind}:${positionKey}:${expectedUci}` (where `positionKey` is the position *before* the user's move).
  - Fields: `cardKind` (`'opening' | 'mistake'`), `positionKey`, `expectedUci`, `acceptedUcis` (for mistake cards with MultiPV moves within 50cp), `due`, `stability`, `difficulty`, `elapsedDays`, `scheduledDays`, `reps`, `lapses`, `state`, `lastReview`, `sourceMeta?`.
  - *Note*: No single `repertoireId` column — repertoires look up their cards by joining `nodes.parentPositionKey + nodes.uci` against `cards`.
- **`reviewLog`** (append-only):
  - `id` (UUID), `cardKey`, `cardKind`, `rating` (`1=Again | 2=Hard | 3=Good | 4=Easy`), `reviewedAt` (ISO string), `durationMs`.
- **`meta`**: key-value store for user settings (e.g. `drillMode: 'line-walk' | 'flashcard'`, `streak`, `lastStudyDate`).

---

## 5. Learning Mechanics

### 5.1 Lesson Mode (Guided)
- Step through any line in a repertoire with zero FSRS penalty.
- Displays move comments, Lichess-style arrows (`[%cal]`) and square highlights (`[%csl]`), variation branch switcher, and optional check questions (`exercise`).

### 5.2 Drill Mode (Hybrid Line-Walk + Auto-Graded FSRS)
- **Line-walk (default)**: Picks a line containing at least one due (or new) card, fast auto-replays setup moves from the root at ~250ms/move up to the first due user position, then tests due moves along that line.
- **Flashcard-jump toggle**: Jumps directly to due positions for rapid-fire review.
- **Auto-grading**:
  - 1st-try correct (no hint) → rated `Good` (3), shows explanation + advances.
  - Wrong move or Hint clicked → rated `Again` (1), immediately draws an arrow for the expected move + displays its explanation, and requires playing the right move to continue.
  - Subtle `Hard` / `Easy` override buttons available after a correct move without interrupting flow.

### 5.3 Personal Game Mistake Loop (Milestone 2)
- Fetch recent games by username via Chess.com Public API (`api.chess.com/pub/player/{user}/games/...`) and Lichess API (`lichess.org/api/games/user/{user}`), plus manual PGN paste.
- **Step 1 (Instant, no engine)**: Walk each game against your own repertoires to flag the exact first move where you deviated from book.
- **Step 2 (Stockfish WASM Web Worker)**: Scan your moves at fast depth (12–14, MultiPV=3). Flag eval drops `>= 200cp` (or missed mate).
- **Step 3**: Save flagged positions as `cardKind: 'mistake'` FSRS cards storing `acceptedUcis` (all moves within `50cp` of best), enabling instant offline grading without re-running Stockfish during review.

---

## 6. Licensing

- `chessground`: GPL-3.0-or-later
- `Stockfish WASM` (M2): GPL-3.0
- `chess.js`: BSD-2-Clause
- `ts-fsrs`, `dexie`, `zod`, `react`, `tailwindcss`: MIT / Apache-2.0

Because `chessground` (and later Stockfish) are GPL-3.0, release the repository under **GPL-3.0** and keep a `LICENSES` summary if hosting for friends.

---

## 7. Development Roadmap

| # | Milestone | Scope | Done When |
| :--- | :--- | :--- | :--- |
| **0** | **Drill MVP** | Vite + React + TS + Tailwind, Chessground, `chess.js`, `positionKey` + PGN parser + FSRS core with Vitest suite, Dexie storage, 1 annotated starter opening, Lesson + Hybrid Drill modes, PGN import, JSON backup/restore | You can study & drill a real opening end-to-end, import your own PGN, and see FSRS schedule cards for tomorrow |
| **1** | **Content & In-App Editor** | Add 2nd starter opening (Black), Lichess Study URL/PGN import polish, conflict resolution UI, lightweight in-app note/arrow/check-question editor | 2 complete openings (1 White, 1 Black) with explanations and check questions are playable and editable |
| **2** | **Personal Game Mistake Loop** | Chess.com & Lichess username fetcher, opening-book deviation detector, single-threaded Stockfish WASM Web Worker (MultiPV=3), Mistake Cards in the FSRS queue | Your own recent games automatically feed your daily FSRS review queue |
| **3** | **Polish, PWA & Optional Sync** | Keyboard shortcuts polish, offline service worker (`vite-plugin-pwa`), Playwright smoke tests; *optional* Supabase Auth + append-only `review_log` sync only if multi-device pain appears | Feels like a finished daily tool; sync added only if actually needed |
