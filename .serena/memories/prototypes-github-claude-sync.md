---
name: prototypes-github-claude-sync
description: "GitHub branch `prototypes` and the Claude (cloud) artifacts must always be kept in sync"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 8934db4b-c055-45dc-a7fb-39b3a7b3519c
  modified: 2026-11-13T18:28:35.084Z
---

The `prototypes` branch on GitHub (`ianmaciel7/exams-app`, folder `prototypes/`) and the matching Claude artifacts (Exam App 0.1.1 at claude.ai/artifact/MeCzKuKCsr6fY4F8AGxnyC, 0.1.0, the Board Exam App whiteboard, the QConcursos/ExamTopics docs) must always be kept in sync. After any change on one side, update the other and say what was synced.

**Why:** the user works with several AIs (Claude, Codex, Antigravity) and does not want to copy and paste between them. The Google Drive folder `IAs/exam-app` (canonical `0.1.1.zip`, doc "Exam App — Contexto Compartilhado") holds Codex's edits; those get brought into the repo and then published to Claude.

**How to apply:** before editing the prototype, compare the repo copy with the live artifact (hash of `index.html`). Publishing to an artifact that changed elsewhere needs `force` only with the user's explicit OK. The whiteboard cannot be published back from files (Claude offers PNG export only), so sync means re-downloading it into `prototypes/board-exam-app/` and running `board_to_md.py`. See [[agents-md-cross-tool]] for how the files are meant to be read by every tool.
