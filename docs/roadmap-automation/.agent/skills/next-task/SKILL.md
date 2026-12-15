---
name: next-task
description: Execute the next task from ROADMAP.md, run verification, and push
---

1. Run `python3 scripts/next_task.py`. If it returns `NO_TASKS_LEFT`, stop.
2. Read **only** the files listed in the task's `File:` / `Files:` field. Do not scan the entire repository.
3. Implement the task strictly according to `Spec:` and the rules in `AGENTS.md`.
4. Run `bash scripts/verify.sh`. If there are errors, fix them and re-run until it outputs `VERIFY_OK` (max 3 attempts).
5. In `ROADMAP.md`, replace `- [ ] **Txx` with `- [x] **Txx` for this task.
6. Run `git add -A && git commit -m "feat(Txx): <short title>" && git push`.
7. Finish with a brief 2-line summary.
