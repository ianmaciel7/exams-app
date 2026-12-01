---
name: agents-md-cross-tool
description: "How the repo is set up so Claude, Codex and Antigravity share the same instructions and can run the prototype"
metadata:
  node_type: memory
  type: project
  originSessionId: 8934db4b-c055-45dc-a7fb-39b3a7b3519c
  modified: 2026-11-13T18:28:37.621Z
---

The `prototypes` branch has `AGENTS.md` (shared instructions, plain text because Codex has no import syntax), `CLAUDE.md` containing only `@AGENTS.md`, `package.json` with `npm run dev` (python http.server on port 8765, serving `prototypes/`) and `npm run board` (regenerates `BOARD.md`).

**Why:** the user wants to run and edit the prototype in any AI tool. `board.json` is the source of truth for the whiteboard; `BOARD.md` is generated, never edited by hand.

**How to apply:** keep `AGENTS.md` free of `@` imports; put Claude-only notes below the import in `CLAUDE.md`. Related: [[prototypes-github-claude-sync]].
