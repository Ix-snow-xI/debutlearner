import pathlib
import re

text = pathlib.Path("ROADMAP.md").read_text(encoding="utf-8")
m = re.search(r"(- \[ \] \*\*T\d+.*?)(?=\n- \[|\n###|\Z)", text, re.S)
print(m.group(1).strip() if m else "NO_TASKS_LEFT")
