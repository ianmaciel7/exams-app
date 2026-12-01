---
name: prototypes-github-claude-sync
description: Synchronize native artifacts on dev with matching Claude artifacts
metadata:
  type: feedback
---

The current rule is documented in root `AGENTS.md`: `artifacts/` on `dev` is the versioned source of truth, and corresponding Claude Docs and Design artifacts must remain synchronized.

After a merge changing `artifacts/`, update matching Claude artifacts in the same session and record the merged commit. Create missing counterparts, never create duplicates, and never delete an artifact without the owner's approval. Where sources diverge, `dev` wins. Keep private links and local runtime state out of Git.

The former `prototypes` branch, numbered static prototypes and whiteboard export workflow are historical, not the current source of truth. Do not revive them or advance beyond the current approval gate. See [[agents-md-cross-tool]] and [[serena-claude-memory-sync]].
