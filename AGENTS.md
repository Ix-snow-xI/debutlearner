---
trigger: always_on
---

# Project Hard Invariants

Follow these rules strictly on every task. Do NOT read the entire `ROADMAP.md` unless explicitly instructed.

1. **Core Domain Pure TS**: `src/core/` must have zero React/DOM dependencies and run in Vitest (`npm test`).
2. **Position Keys & FSRS**: Cards are keyed via `makeCardKey(cardKind, positionKey, expectedUci)` using normalized `positionKey(fen)`. Review history is append-only in `reviewLog`; daily streak and FSRS state must reuse existing `scheduleReview` and streak logic in `src/data/local/db.ts`.
3. **Data & Security Safety**: Keep `BackupPayloadSchema` backwards-compatible with v1 backups. Enforce size/bound limits (`MAX_BACKUP_BYTES`, `safeJsonParse`) on all imported JSON/puzzles. Never introduce `dangerouslySetInnerHTML`, `innerHTML`, or unsafe UCI strings (`assertSafeUciFen`).
4. **Verification**: Run `bash scripts/verify.sh` after every change; it must output `VERIFY_OK` before finishing.
