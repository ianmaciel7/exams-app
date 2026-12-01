---
name: serena-claude-memory-sync
description: "Project .serena/memories and Claude's remote/auto memories must always be kept in sync"
metadata:
  type: feedback
---

The project's `.serena/memories/` (exams-app repo) and Claude's memories (auto-memory dir `~/.claude/projects/C--Users-ianma-workspace-exams-app/memory/` and the remote Claude branch `origin/claude/project-thread-6zihkn`) must always match. After writing or changing a memory on one side, mirror it to the other and say what was synced.

**Why:** the user works with several AIs (Claude, Codex, Antigravity/Serena) and wants one shared memory, not divergent copies. Same intent as [[prototypes-github-claude-sync]] and [[cross-tool-session-recovery]].

**How to apply:** at the start and end of a task, compare both memory sets (names and content) and copy the newer one over. Serena memories are plain Markdown files under `.serena/memories/`; Claude memories use frontmatter plus a `MEMORY.md` index.
