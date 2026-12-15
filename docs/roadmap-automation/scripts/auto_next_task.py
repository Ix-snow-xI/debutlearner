"""Run /next-task sequentially in fresh conversations up to a target task."""

from __future__ import annotations

import argparse
import json
import os
import pathlib
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request

DEFAULT_MAX_TASK = 20
DEFAULT_POLL_SECONDS = 10
DEFAULT_TIMEOUT_SECONDS = 1800


def get_next_task_id(cwd: str) -> str | None:
    out = subprocess.check_output(
        ["python3", "scripts/next_task.py"], cwd=cwd, text=True
    ).strip()
    if out == "NO_TASKS_LEFT":
        return None
    m = re.search(r"\*\*T(\d+)", out)
    if not m:
        raise RuntimeError(f"Cannot parse task ID from next_task.py output: {out[:120]}")
    return f"T{int(m.group(1)):02d}"


def call_conversation_service(
    ls_address: str, csrf_token: str, method: str, payload: dict
) -> dict:
    url = f"http://{ls_address}/product.v1.ConversationService/{method}"
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "Connect-Protocol-Version": "1",
            "x-antigravity-csrf-token": csrf_token,
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"{method} HTTP {e.code}: {body}") from e


def wait_until_idle(
    ls_address: str,
    csrf_token: str,
    conv_id: str,
    poll_seconds: int,
    timeout_seconds: int,
) -> str:
    # Give the server a moment to transition the new conversation into RUNNING.
    time.sleep(3)
    deadline = time.monotonic() + timeout_seconds
    while time.monotonic() < deadline:
        res = call_conversation_service(
            ls_address, csrf_token, "GetConversation", {"conversationId": conv_id}
        )
        run_state = res.get("state", {}).get("runState", "")
        if run_state == "RUN_STATE_IDLE":
            return run_state
        if run_state == "RUN_STATE_CANCELLING":
            raise RuntimeError(f"Conversation {conv_id} is cancelling")
        time.sleep(poll_seconds)
    raise TimeoutError(f"Conversation {conv_id} did not finish within {timeout_seconds}s")


def build_done_checklist(cwd: str, task_ids: list[str]) -> list[str]:
    """Return Done: lines from ROADMAP.md for tasks in task_ids that are marked [x]."""
    if not task_ids:
        return []
    text = (pathlib.Path(cwd) / "ROADMAP.md").read_text(encoding="utf-8")
    lines: list[str] = []
    for task_id in task_ids:
        block_match = re.search(
            rf"^- \[x\] \*\*{re.escape(task_id)}\b([^\n]*)(.*?)(?=\n- \[|\n###|\Z)",
            text,
            re.S | re.M,
        )
        if not block_match:
            continue
        title = block_match.group(1).strip().rstrip("*").strip()
        done_match = re.search(r"^\s*-\s*Done:\s*(.+)$", block_match.group(2), re.M)
        done_text = done_match.group(1).strip() if done_match else "(no Done: line)"
        label = f"{task_id} {title}" if title else task_id
        lines.append(f"- [ ] {label}: {done_text}")
    return lines


def parse_cli_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(description="Run /next-task sequentially in fresh conversations.")
    p.add_argument("--max-task", type=int, default=DEFAULT_MAX_TASK)
    p.add_argument("--poll-seconds", type=int, default=DEFAULT_POLL_SECONDS)
    p.add_argument("--timeout-seconds", type=int, default=DEFAULT_TIMEOUT_SECONDS)
    p.add_argument("--model", default=None)
    p.add_argument("--dry-run", action="store_true")
    return p.parse_args([] if "WORKSPACES" in globals() else sys.argv[1:])


def main() -> None:
    wf_args = globals().get("args") or {}
    cli = parse_cli_args()

    ls_address = os.environ.get("ANTIGRAVITY_LS_ADDRESS") or wf_args.get("ls_address", "")
    csrf_token = os.environ.get("ANTIGRAVITY_CSRF_TOKEN") or wf_args.get("csrf_token", "")
    project_id = os.environ.get("ANTIGRAVITY_PROJECT_ID") or wf_args.get("project_id", "")
    if not ls_address or not csrf_token:
        raise RuntimeError(
            "Missing ANTIGRAVITY_LS_ADDRESS / ANTIGRAVITY_CSRF_TOKEN (set env or pass in run_workflow Args)."
        )

    max_task = int(wf_args.get("max_task", cli.max_task))
    poll_seconds = int(wf_args.get("poll_seconds", cli.poll_seconds))
    timeout_seconds = int(wf_args.get("timeout_seconds", cli.timeout_seconds))
    model = wf_args.get("model", cli.model)
    dry_run = bool(wf_args.get("dry_run", cli.dry_run))

    workspaces = globals().get("WORKSPACES") or ()
    cwd = workspaces[0] if workspaces else os.getcwd()
    emit = globals().get("log", print)

    if dry_run:
        task_id = get_next_task_id(cwd)
        convs = call_conversation_service(
            ls_address, csrf_token, "ListConversations", {"pageSize": 1}
        )
        emit(f"dry_run ok: next_task={task_id}, max_task=T{max_task:02d}, convs={len(convs.get('conversations', []))}")
        return

    attempted_tasks: list[str] = []
    last_task_id = None
    try:
        while True:
            task_id = get_next_task_id(cwd)
            if task_id is None:
                emit("NO_TASKS_LEFT")
                break

            task_num = int(task_id[1:])
            if task_num > max_task:
                emit(f"Reached {task_id} (> T{max_task:02d}), stopping.")
                break

            if task_id == last_task_id:
                raise RuntimeError(f"Task {task_id} was not marked done in ROADMAP.md; stopping to avoid loop.")
            last_task_id = task_id

            phase_fn = globals().get("phase")
            if callable(phase_fn):
                phase_fn(task_id)

            payload: dict = {
                "title": f"Auto {task_id}",
                "tags": ["automation", "next-task"],
                "prompt": [{"text": "/next-task"}],
            }
            if project_id:
                payload["projectId"] = project_id
            if model:
                payload["model"] = model

            created = call_conversation_service(
                ls_address, csrf_token, "CreateConversation", payload
            )
            conv_id = created["conversation"]["id"]
            attempted_tasks.append(task_id)
            emit(f"Started {task_id} in conversation {conv_id}")

            wait_until_idle(ls_address, csrf_token, conv_id, poll_seconds, timeout_seconds)
            emit(f"Finished {task_id} ({conv_id})")
    finally:
        checklist = build_done_checklist(cwd, attempted_tasks)
        emit("=== COMPLETED TASKS CHECKLIST ===")
        if checklist:
            for item in checklist:
                emit(item)
        else:
            emit("- (none)")


if __name__ == "__main__" or "WORKSPACES" in globals():
    main()
