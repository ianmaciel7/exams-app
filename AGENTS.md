# AGENTS.md

Personal exam-prep system (Exams App). Conversation with the owner is in Portuguese; project documents and memories are in English. Work follows GitHub Flow: branch, pull request into `dev`, and always delete merged feature branches (local and remote) via GitHub CLI (`gh pr merge --delete-branch`), never deleting `main`, `stag`, or `dev`.

## Scope and current stage

- Attempt 02 starts at Stage 1 (Intent). No active Intent, Spec, brand, design system or prototype has been approved. See README.md for proposed review gates.
- Attempt 01 is historical only in the verified [Exams Archive snapshot](https://github.com/ianmaciel7/exams-app-archive/releases/tag/exams-app-attempt-01-2026-12-03); do not silently reintroduce its requirements. Stage 3 (Build) remains blocked until explicit owner approval.
- The active inventory and review gates are in README.md. Attempt 01 memories and process notes are in the Exams Archive snapshot at archive/attempt-01/.serena/memories; consult them only as historical evidence.

## Portable artifacts

- Native Open Artifact folders (Open Artifact `0.17.0`+) under `artifacts/` will be the single active versioned source of truth once created and approved. Do not commit duplicate Markdown exports; generate temporary exports on demand with `open-artifact export`.
- Run the artifact `check` action/command for each changed native folder before committing. For Docs, export `--tab Intent` or `--tab Spec` when needed.
- Use `open-artifact` on `PATH` or the connected Open Artifact MCP tools (`Artifact`, `ArtifactData`, `ArtifactComments`). If `open-artifact` is unavailable on `PATH`, fall back to `node ~/.agents/open-artifact/runtime/<version>/scripts/open-artifact.mjs`.
- Keep native Doc tab files, `doc/.sessions.json`, and `doc/.people.json` together. Keep local runtime state (`.artifact.json`, `_agent/`, `history/`, `doc/history/`, `.sharing.json`, logs, scratch files), private comments, reference PDFs, and credentials out of Git (per each artifact's `.gitignore`).
- Apply agreed changes from Claude Projects to the native source in one PR. After merge, align the Claude Docs/Artifacts to that commit and record the commit reference.
- Standing rule (Ian, 2026-12-01): Claude artifacts must always stay synchronized with `artifacts/` on `dev`. Every merge that changes `artifacts/` must be followed, in the same session, by updating the matching Claude artifact (Docs and Design) to the merged commit, never creating duplicates. Create any missing counterpart; never delete without Ian's OK. Where they differ, `dev` wins. For the restart, preserve existing Claude artifacts as historical; reconcile their organization with the owner before creating new counterparts or modifying old content.

## Project memory

- Attempt 02 starts without inherited Serena memories. Create new English project memories in `.serena/memories/` only from verified Attempt 02 facts and approved decisions; mirror them with Claude project memory and submit updates by PR into `dev`. Do not restore archived memories as active instructions.

## Subagent orchestration

- Ian explicitly requests coordinated subagent work for tasks with independent workstreams when the environment supports it. Delegate suitable research, implementation, or verification in parallel, assigning clear scopes and avoiding overlapping edits. The primary agent integrates results and verifies the outcome.
- Use judgment for small or inherently sequential tasks, and explain when delegation is unavailable or does not meaningfully help. Respect higher-priority session instructions and the user's task-specific preferences.

## Mandatory tooling

Use these token-saving tools on every task before falling back to plain grep, find, or full-file reads:

- **context7**: look up current library, framework, and API documentation instead of answering from memory.
- **CodeGraph** ([.codegraph](.codegraph)): query the index (`codegraph_explore` or `codegraph explore "<query>"`) to locate and understand JS/TS code (Design System and Prototype). The index is local and gitignored.
- **Serena** ([.serena](.serena)): read the Serena instructions manual first, use its symbol tools and, when created, the new Attempt 02 memories in `.serena/memories/`; keep those memories in English and mirrored with Claude project memory.
- For native Open Artifact Docs and Design canvases not indexed as code, use Open Artifact tools (`Artifact`, `ArtifactData`, or `open-artifact` CLI).

## Token-efficient workflow

Apply these tools whenever their purpose fits the task; do not invoke tools pointlessly on unrelated tasks. Follow higher-priority instructions and disclose unavailable or failed tools.

- **token-saviour**: select an efficient retrieval and output strategy before substantial code exploration or verbose commands.
- **RTK**: use `rtk` for supported shell commands and verbose output, preserving raw output and exit status when exact results are needed. Fall back to the original command if unsupported.
- **context-mode**: use `ctx_execute` for filtering or analyzing outputs longer than about 20 lines; use its index/search for large material and `ctx_resume` after context recovery.
- **ctx**: search indexed agent history for relevant prior decisions and use blame for provenance when available. Report index failures rather than treating missing results as evidence. Use `ctx sift` for verbose commands when appropriate, retaining raw output when exact bytes matter.
- **Ponytail**: apply its smallest complete change principles to coding tasks, retaining necessary validation, accessibility and tests.
- **Caveman**: use concise responses while preserving technical facts, warnings and clarity. Follow the owner's preferred tone.
- **Engram**: consult durable memory when relevant; record verified durable decisions only when appropriate, without replacing the versioned Serena project memories.
