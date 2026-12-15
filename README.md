# Chess Lab

Local-first, zero-backend chess opening & personal mistake trainer built with React, TypeScript, Vite, Chessground, `chess.js`, `ts-fsrs`, Dexie (IndexedDB), and Stockfish WASM.

## Features

- **Guided Lesson Mode**: Step through annotated opening trees with explanations, Lichess-style arrows/highlights (`[%cal]`/`[%csl]`), variation switcher, interactive check questions, and inline note/exercise editing.
- **Hybrid FSRS Drill Mode**: Fast auto-replay (`Line-Walk`) or instant `Flashcard Jump` with auto-graded FSRS spaced repetition (`1st try = Good`, `mistake/hint = Again`, optional `Hard`/`Easy` override).
- **Starter Repertoires**: Spanish Opening (Ruy Lopez) for White and Alekhine's Defense for Black, plus PGN import with repertoire conflict detection.
- **Personal Game Mistake-Loop**: Fetch recent games from Chess.com (`YOUR-NICKNAME`) or Lichess (`YOUR-NICKNAME`) or paste PGNs, detect opening-book deviations and Stockfish WASM blunders (`>= 200cp`, MultiPV=3), and drill them as FSRS Mistake Cards.
- **Local-First & Portable**: All data stays in IndexedDB with 1-click JSON backup/restore.

## Quick Start

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — start local Vite dev server
- `npm test` — run Vitest unit suite (`src/core/`)
- `npm run build` — TypeScript check + production bundle (`dist/`, includes offline PWA service worker)
- `npm run test:e2e` — run Playwright smoke tests against built preview (`npm run build` first)

## Deploy (Cloudflare Pages / Netlify / Vercel)

- Build command: `npm run build`
- Publish directory: `dist`

See [docs/architecture.md](docs/architecture.md) and [docs/content-format.md](docs/content-format.md) for architecture details.
