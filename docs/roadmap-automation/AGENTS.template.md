---
trigger: always_on
---

# Project Hard Invariants

Follow these rules strictly on every task. Do NOT read the entire `ROADMAP.md` unless explicitly instructed.

1. **Architecture / Ownership**: (Add project-specific module boundaries or single-source-of-truth rules here.)
2. **Data / API Safety**: (Add schema migration, backwards-compatibility, or security rules here.)
3. **Verification**: Run `bash scripts/verify.sh` after every change; it must output `VERIFY_OK` before finishing.
