# Exams App
- Ian's personal public-exam (concursos) system: history of notices, exams, questions, answer keys, results, notes; relations between boards, positions, subjects, topics; detect recurring mistakes; review with active recall and spaced repetition.
- Personal use by Ian; opening to other candidates is possible in the future, not a priority.
- Repo: https://github.com/ianmaciel7/exams-app (branches main, dev, stag). GitHub tasks start from the current dev and use dev as the PR base.
- Language: conversation in Portuguese; project documents in English.
- GitHub as the single source, used by several AIs: AGENTS.md at the root (CLAUDE.md imports @AGENTS.md), GitHub Flow with PRs.
- Memory sync (decided 12/01): this memory must stay mirrored in .serena/memories/ in the repo (dev), for Serena and other AIs. Every relevant memory update becomes a PR to dev updating these files.
- Process: Anthropic's AI-native SDLC playbook (Plan, Design, Build, Test, Deploy, Maintain). Stage 1 Intent approved; Stage 2 Design: Spec approved, then Brand Exploration > Brand Guidelines > Design System > Motion > Screens > Interactive Prototype > Design Review (internal points = project adaptation). Stage 3+ blocked. Never advance without explicit approval. Distinguish official from adaptation. Do not invent official standards; no extra stages, documents or features.
- Standalone Claude Design will be shut down on 12/14/2026: Design System and prototypes built with Artifacts integrated into Claude.
- Reset 12/01 (history): Ian deleted the old brand Artifacts in Claude and PR #37 removed the old artifacts/exams-app, brand-exploration and brand-exploration-2026 (recoverable via Git). Afterwards dev received new brand work: artifacts/brand-exploration/research-strategy and artifacts/brand-exploration/visual-benchmark (PRs #39 to #41). AGENTS.md places the project at the Brand Exploration approval point; check dev before assuming the state. Nothing brand-related is approved.
- Sources: approved = native Open Artifact Docs in artifacts/intent and artifacts/spec on dev (single versioned source; no duplicate Markdown in Git, only temporary exports via open-artifact export). Approved changes go in a PR to dev, then the Claude Docs are aligned to the merged commit. On divergence, dev wins.
- Docs in Claude = review, comments and history: Intent (https://claude.ai/artifact/DtArvvmabd2fkLPXrRnDiw) and Spec (https://claude.ai/artifact/84pyAZyZ9rd2AGe5Ct8eJm). The Spec tab inside Intent is historical reference only.
- Design Direction & Research Brief 2026: Ian has his own Markdown (complementary reference, not an official stage); not yet received.
- References/exams holds the reference PDFs: do not move or copy them to GitHub.
- Scope = prototyping only, to validate visual identity, Design System, Motion, layout, responsiveness and navigation. No auth, users, database, backend, payments or infra.
- Prototype flow: open app with no exam selected > sidebar with exams > choose DATAPREV 2026 or PPSA 2025 > see real questions (statement, alternatives, images, tables) > navigate. Out: solving/grading, filters, search, mock exams, timer, reports, notes, last-question memory. Annulled questions appear as in the original, without an answer key.
- Reference exams (official documents only):
  - DATAPREV 2026: IT Analyst, Software Development, FGV, Type 1 booklet, 70 questions (A–E), held 2026-10-11. Q58 annulled.
  - PPSA 2025: IT Analyst, Systems Development, position 303, IDCAP, 60 questions (A–D), held 2025-06-29. The available file is a "prova matriz" with "(Correta: X)", do not display.
- Prototype approval criteria: select both exams in the sidebar; read and navigate the questions of both; content faithful to the original exam; desktop and mobile; identity, DS, layout and animations consistent and approved by Ian; full flow walkable.
- Also out: knowledge graph, flashcards, spaced repetition, advanced PDF reading, AI.
- Earlier attempts failed due to early scope growth, rework, weak visual identity/UX.
- PDFs: /mnt/project-files/References/exams/<organization>/<year>/, pattern <organization>-<year>-<description>.pdf. Pending: dataprev/2023 and 2024 (remove?), ppsa-2025-nao-identificado-01/-02.
- Mandatory tooling (decided 12/01): on every task use context7 (library docs), CodeGraph (.codegraph) and Serena (.serena) before grep/find or full-file reads; documented in AGENTS.md. This repo is documents-only, so CodeGraph/Serena may return little; fall back to Open Artifact tools.
- Standing rule (Ian, 2026-12-01): Claude artifacts must always be synchronized with artifacts/ on dev. After every merge that changes artifacts/, update the matching Claude artifact (Docs and Design) to the merged commit, never create duplicates; create any missing counterpart; never delete without Ian's OK; dev wins on divergence. Mirrored in AGENTS.md.

## Related memories

- [Shared project instructions across Claude, Codex and Antigravity](agents-md-cross-tool.md)
- [Historical recovery hints for local agent sessions](cross-tool-session-recovery.md)
- [Synchronize native artifacts on dev with matching Claude artifacts](prototypes-github-claude-sync.md)
- [Mirror project memory across Serena and Claude](serena-claude-memory-sync.md)
- [Historical global agent configuration reference](serena-global-agents-cli-global-scope.md)
- [Historical Antigravity conversation export reference](serena-global-agy-conversation-export.md)
