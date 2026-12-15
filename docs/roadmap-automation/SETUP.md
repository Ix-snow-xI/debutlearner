# Roadmap Automation Template

Minimal setup for running `ROADMAP.md` tasks sequentially via `/next-task` or `scripts/auto_next_task.py` in any repository.

## Files Included

- `.agent/skills/next-task/SKILL.md` — `/next-task` skill instructions.
- `.agent/workflows/next-task.md` — `/next-task` workflow instructions.
- `scripts/next_task.py` — extracts the first `- [ ] **Txx` task block from `ROADMAP.md`.
- `scripts/auto_next_task.py` — runs `/next-task` sequentially in fresh Antigravity conversations up to `--max-task`.
- `scripts/verify.sh` — verification gate (must exit 0 and print `VERIFY_OK`).
- `ROADMAP.template.md` — expected task format for `ROADMAP.md`.
- `AGENTS.template.md` — starter `AGENTS.md` invariants.

## 1. Copy into Your New Repo

```bash
cp -r /path/to/Robloxussy/templates/roadmap-automation/. /path/to/your-repo/
```

## 2. Ask the Agent in the New Repo to Configure It

Paste this prompt to the agent in your new repository:

> Configure the roadmap automation template in this repo:
> 1. Inspect the project stack (build, lint, typecheck, tests) and update `scripts/verify.sh` so it runs the real checks and prints `VERIFY_OK` on success. Run `bash scripts/verify.sh` to verify it passes.
> 2. Create or convert `ROADMAP.md` using `ROADMAP.template.md` format (`- [ ] **T01 — ...**` with `Files:`, `Spec:`, `Done:` lines) based on my project's roadmap/tasks.
> 3. Create or update `AGENTS.md` (using `AGENTS.template.md` as a base) with this repo's hard architectural invariants.
> 4. Run `python3 scripts/next_task.py` and `chmod +x scripts/verify.sh` to confirm the pipeline is ready, then remove `ROADMAP.template.md`, `AGENTS.template.md`, and `SETUP.md` if no longer needed.

## 3. Running Automation

- **Single task**: type `/next-task` in chat.
- **Batch loop** (via CLI or `run_workflow`):
  ```bash
  python3 scripts/auto_next_task.py --dry-run
  python3 scripts/auto_next_task.py --max-task 10
  ```
  Requires `ANTIGRAVITY_LS_ADDRESS` and `ANTIGRAVITY_CSRF_TOKEN` (and optional `ANTIGRAVITY_PROJECT_ID`), or pass them via `run_workflow` `Args`.
