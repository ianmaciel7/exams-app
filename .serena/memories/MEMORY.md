# Exams App
- Ian's personal public-exam (concursos) system: history of notices, exams, questions, answer keys, results, notes; relations between boards, positions, subjects, topics; detect recurring mistakes; review with active recall and spaced repetition. Personal use first; opening to other candidates is not a priority.
- Repo: https://github.com/ianmaciel7/exams-app (branches `main`, `dev`, `stag`). Work branches from `dev`, opens PRs into `dev`, and deletes merged feature branches (`gh pr merge --delete-branch`).
- Language: conversation in Portuguese; project documents and memories in English.
- Shared instructions & memory: `AGENTS.md` at root (`CLAUDE.md` imports `@AGENTS.md`); project memory mirrored in `.serena/memories/` via PRs to `dev`.
- Process & current inventory: see [[ai-native-sdlc]] for SDLC gates and [[repo-state]] for the 8 native Open Artifact folders on `dev`. Stage 3 (Build) remains blocked until explicit approval.
- Standalone Claude Design shuts down on 2026-12-14: Design System and prototypes use Open Artifact / Claude-integrated Artifacts.
- Standing rule (Ian, 2026-12-01): Claude artifacts must stay synchronized with `artifacts/` on `dev`. After every merge changing `artifacts/`, update the matching Claude artifact to the merged commit (never duplicate; create missing counterparts; never delete without Ian's OK; `dev` wins on divergence).
- Reference PDFs live locally under `docs/references/exams/<organization>/<year>/` (gitignored; only `mapa-renomeacao.csv` is tracked).
- Reference exams (official documents only):
  - **DATAPREV 2026**: IT Analyst, Software Development, FGV, Type 1 booklet, 70 questions (A–E), held 2026-10-11 (Q58 annulled).
  - **PPSA 2025**: IT Analyst, Systems Development, position 303, IDCAP, 60 questions (A–D), held 2025-06-29.
- Current prototype scope (Stage 2, updated through PRs `#93`–`#113`):
  - **In scope:** empty start state -> sidebar with exams (DATAPREV 2026, PPSA 2025) -> real questions (statement, alternatives, images, tables) -> answering flow (`Responder`, global `Auto-check` in reading header, official answer keys, semantic feedback, annulled notice without answer key, personal stats, exact-question navigator, progress summary, local persistence) on desktop and mobile.
  - **Out of scope (Stage 2):** auth, users, backend, database, payments, infra, filters, search, mock exams, timer, notes, knowledge graph, flashcards, spaced repetition, advanced PDF reading, AI.
- Earlier attempts failed due to early scope growth, rework, and weak visual identity/UX.
- Mandatory tooling: use `context7`, `CodeGraph` (`.codegraph`), and `Serena` (`.serena`) on every task before plain grep/find or full-file reads; use Open Artifact tools (`Artifact`, `ArtifactData`, `open-artifact` CLI) for native Docs/Design artifacts.

## Related memories

- [Grok Bot-style character is reference only (archived)](grok-bot-character-reference.md)
- [Open Artifact Windows drive-letter casing rule](open-artifact-windows-drive-case.md)
- [Open Artifact naming standard (Title Case, no prefix)](open-artifact-naming-standard.md)
- [Current repository inventory](repo-state.md)
- [AI-native SDLC process and stage gates](ai-native-sdlc.md)
- [Historical superseded brand exploration restructure](brand-exploration-restructure.md)
- [Product Intent interview answers and current status](product-intent-interview.md)
- [Shared project instructions across Claude, Codex and Antigravity](agents-md-cross-tool.md)
- [Historical recovery hints for local agent sessions](cross-tool-session-recovery.md)
- [Synchronize native artifacts on dev with matching Claude artifacts](prototypes-github-claude-sync.md)
- [Mirror project memory across Serena and Claude](serena-claude-memory-sync.md)
- [Historical global agent configuration reference](serena-global-agents-cli-global-scope.md)
- [Historical Antigravity conversation export reference](serena-global-agy-conversation-export.md)
- [Paginated question list (10 per page), shared Question component](question-list-pagination.md)
- [Question metadata as related objects with previews](question-relations.md)
- [Prototype remodel plan and Ian's five decisions (2026-12-03)](prototype-remodel-plan.md)
- [Prototype restart: Ian deleted the prototype, start from zero (2026-12-03)](prototype-restart.md)
