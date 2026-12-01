---
name: serena-claude-memory-sync
description: Mirror project memory across Serena and Claude
metadata:
  type: feedback
---

Keep project memory in `.serena/memories/` aligned with corresponding Claude project memory. Check current `dev` and compare relevant memory content at the start and end of work when both systems are accessible.

Apply relevant updates through a PR to `dev`. Reconcile conflicts using current approved project instructions rather than blindly copying the newest timestamp. Keep project documents and memories in English. Do not publish private session identifiers, credentials, local machine paths or unrelated global memories containing sensitive information.

When the Claude side cannot be accessed, explicitly report that synchronization is unverified; do not claim both systems match. See root `AGENTS.md`.
