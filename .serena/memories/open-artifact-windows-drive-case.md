---
name: open-artifact-windows-drive-case
description: Prevent duplicate workspace tabs in Open Artifact on Windows caused by drive letter casing
metadata:
  type: project
---

On Windows, Open Artifact groups artifacts by workspace using case-sensitive string comparison on `root`, `project`, and `owner.workspace` inside `~/.agents/open-artifact/artifacts/art_*.json`.

- **Rule:** Always use uppercase drive letter `C:\...` (never lowercase `c:\...`) whenever passing paths to Open Artifact (`folder`, `adopt`, `publish`, CLI commands).
- **Check & recovery:** If Open Artifact (`http://127.0.0.1:4800/`) ever splits `exams-app (workspace)` into two tabs, inspect `~/.agents/open-artifact/artifacts/art_*.json` and normalize `"c:\\Users\\..."` to `"C:\\Users\\..."` in `root`, `project`, and `owner.workspace`.
