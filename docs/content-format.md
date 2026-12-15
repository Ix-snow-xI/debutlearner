# Chess Lab — Content & PGN Format Specification

## 1. Supported Input Sources

1. **Annotated PGN files** (including exported Lichess Studies)
2. **Bundled static JSON courses** (pre-normalized `Repertoire` + `RepertoireNode[]` shipped in `src/data/seed/`)
3. **In-app edits** (stored in IndexedDB and exportable via JSON backup)

Paid courses (Chessly, Chessable, etc.) must never be copied or uploaded.

---

## 2. PGN & Lichess Annotation Conventions

The PGN importer (`src/core/chess/pgnImport.ts`) parses:

- **Recursive variations**: `( ... )` branches at any depth.
- **Move comments**: `{ explanation text }` attached to the preceding move.
- **NAGs**: Standard numeric annotation glyphs (`$1` = `!`, `$2` = `?`, `$3` = `!!`, `$4` = `??`, `$5` = `!?`, `$6` = `?!`) as well as inline symbols (`!`, `?`, `!!`, `?!`, `!?`).
- **Lichess Arrows (`[%cal ...]`)**: Inside `{ ... }` comments, e.g. `[%cal Gg1f3,Rf1c4]`.
  - Color prefixes: `G` = green, `R` = red, `Y` = yellow, `B` = blue.
  - Stripped from visible comment prose and converted to `arrows: { from, to, color }[]`.
- **Lichess Square Highlights (`[%csl ...]`)**: Inside `{ ... }` comments, e.g. `[%csl Gf7,Rd4]`.
  - Stripped from visible comment prose and converted to `highlights: { square, color }[]`.

---

## 3. Normalized Node Schema

Each move in a repertoire tree is stored as a `RepertoireNode` (validated with Zod in `src/core/validation/schemas.ts`):

```ts
export interface RepertoireNode {
  id: string;
  repertoireId: string;
  parentId: string | null;       // null for the first move(s) from root
  parentPositionKey: string;     // normalized FEN BEFORE this move
  positionKey: string;           // normalized FEN AFTER this move
  san: string;                   // e.g. "Nf3"
  uci: string;                   // e.g. "g1f3"
  ply: number;                   // 1-based half-move index
  isUserMove: boolean;           // true when move color === repertoire.color
  comment?: string;              // clean prose ('why' behind the move)
  nags?: number[];
  arrows?: { from: string; to: string; color: 'green' | 'red' | 'yellow' | 'blue' }[];
  highlights?: { square: string; color: 'green' | 'red' | 'yellow' | 'blue' }[];
  exercise?: {
    prompt: string;
    choices: string[];
    answerIndex: number;
    explanation: string;
  };
  sort: number;                  // 0 = main line, 1+ = sidelines
}
```

---

## 4. Card Generation & Conflict Rules

1. **Card creation**: Every node with `isUserMove === true` maps to one FSRS card keyed by:
   ```text
   opening:<parentPositionKey>:<uci>
   ```
2. **Transpositions**: If two different branches reach the same `parentPositionKey` and expect the same `uci`, they share a single card.
3. **Conflict detection**: If two nodes inside the same repertoire share the same `parentPositionKey` with `isUserMove === true` but have **different** `uci` moves, the importer emits a `RepertoireConflict` warning:
   ```ts
   export interface RepertoireConflict {
     positionKey: string;
     moves: { san: string; uci: string; nodeId: string }[];
   }
   ```
   A repertoire should have one canonical user move per position (opponent moves can branch freely).
