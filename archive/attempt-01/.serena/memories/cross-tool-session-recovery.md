---
name: cross-tool-session-recovery
description: Historical recovery hints for local agent sessions
metadata:
  type: project
---

These paths are historical implementation details, not a stable API. Check the installed version and supported export or recovery options first.

- Claude Code: project session JSONL files may exist under `~/.claude/projects/`; auto-memory may live in the corresponding project memory directory. Cloud work may have a GitHub PR or session branch.
- Codex: local session files may exist under `~/.codex/sessions/` or `~/.codex/archived_sessions/`; prefer supported session history and export features over direct access to private state databases.
- Antigravity: local conversation data may exist under `~/.gemini/antigravity/brain/`. Use supported export mechanisms where available.

Recover only authorized project context. Session transcripts, local caches, databases, private links and credentials must not be committed to the public repository. Review and redact exported material before sharing. The current project source of truth is `dev`, not session history.
