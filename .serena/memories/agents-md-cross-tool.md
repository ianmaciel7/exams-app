---
name: agents-md-cross-tool
description: Shared project instructions across Claude, Codex and Antigravity
metadata:
  type: project
---

Use root `AGENTS.md` as shared instructions and `CLAUDE.md` to import it. Keep shared instructions compatible with all agents; put tool-specific instructions in their appropriate configuration.

Start from current `dev`, use GitHub Flow and obey the current approval gate in `AGENTS.md`. Use native Open Artifact folders as the versioned source of truth. Do not assume the former prototypes branch, static HTTP server, board generator or npm scripts still exist.

Historical context: the previous prototype used a static HTTP server and generated board document. Those conventions are not current requirements. See [[prototypes-github-claude-sync]] and [[serena-claude-memory-sync]].
