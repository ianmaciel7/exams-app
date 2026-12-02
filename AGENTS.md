# AGENTS.md

Personal exam-prep system (Exams App). Conversation with the owner is in Portuguese; project documents and memories are in English. Work follows GitHub Flow: branch, pull request into `dev`, and always delete merged feature branches (local and remote) via GitHub CLI (`gh pr merge --delete-branch`), never deleting `main`, `stag`, or `dev`.

## Scope and current stage

- Current stage: **Stage 2 (Design)** prototyping on `dev` (Intent, Spec, Brand Exploration, Design System, Interactive Prototype, and Motion System). **Stage 3 (Build)** — backend, auth, database, and production app code — remains blocked until Ian gives explicit approval.
- See [.serena/memories/repo-state.md](.serena/memories/repo-state.md) for the single inventory of artifacts and folders, and [.serena/memories/ai-native-sdlc.md](.serena/memories/ai-native-sdlc.md) for the SDLC process and gates.

## Portable artifacts

- Native Open Artifact folders (Open Artifact `0.17.0`+) under `artifacts/` are the single versioned source of truth (`intent`, `spec`, `brand-exploration/*`, `design-system`, `prototype/canvas`, `motion`). Do not commit duplicate Markdown exports; generate temporary exports on demand with `open-artifact export`.
- Run the artifact `check` action/command for each changed native folder before committing. For Docs, export `--tab Intent` or `--tab Spec` when needed; the `Spec (historical)` tab in Intent is retained for reference and excluded from Intent exports.
- Use `open-artifact` on `PATH` or the connected Open Artifact MCP tools (`Artifact`, `ArtifactData`, `ArtifactComments`). If `open-artifact` is unavailable on `PATH`, fall back to `node ~/.agents/open-artifact/runtime/<version>/scripts/open-artifact.mjs`.
- Keep native Doc tab files, `doc/.sessions.json`, and `doc/.people.json` together. Keep local runtime state (`.artifact.json`, `_agent/`, `history/`, `doc/history/`, `.sharing.json`, logs, scratch files), private comments, reference PDFs, and credentials out of Git (per each artifact's `.gitignore`).
- Apply agreed changes from Claude Projects to the native source in one PR. After merge, align the Claude Docs/Artifacts to that commit and record the commit reference.
- Standing rule (Ian, 2026-12-01): Claude artifacts must always stay synchronized with `artifacts/` on `dev`. Every merge that changes `artifacts/` must be followed, in the same session, by updating the matching Claude artifact (Docs and Design) to the merged commit, never creating duplicates. Create any missing counterpart; never delete without Ian's OK. Where they differ, `dev` wins.

## Project memory

- Project memory is mirrored in [.serena/memories](.serena/memories) for Serena and other agents; updates go through a PR into `dev`.

## Subagent orchestration

- Ian explicitly requests coordinated subagent work for tasks with independent workstreams when the environment supports it. Delegate suitable research, implementation, or verification in parallel, assigning clear scopes and avoiding overlapping edits. The primary agent integrates results and verifies the outcome.
- Use judgment for small or inherently sequential tasks, and explain when delegation is unavailable or does not meaningfully help. Respect higher-priority session instructions and the user's task-specific preferences.

## Mandatory tooling

Use these token-saving tools on every task before falling back to plain grep, find, or full-file reads:

- **context7**: look up current library, framework, and API documentation instead of answering from memory.
- **CodeGraph** ([.codegraph](.codegraph)): query the index (`codegraph_explore` or `codegraph explore "<query>"`) to locate and understand JS/TS code (Design System and Prototype). The index is local and gitignored.
- **Serena** ([.serena](.serena)): read the Serena instructions manual first, use its memories and symbol tools, and keep [.serena/memories](.serena/memories) in English and mirrored with Claude project memory.
- For native Open Artifact Docs and Design canvases not indexed as code, use Open Artifact tools (`Artifact`, `ArtifactData`, or `open-artifact` CLI).
