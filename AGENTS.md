# AGENTS.md

Personal exam-prep system (Exams App). Conversation with the owner is in Portuguese; project documents are in English. Work follows GitHub Flow: branch, pull request into `dev`, and always delete merged feature branches (local and remote) via GitHub CLI (`gh pr merge --delete-branch`), never deleting `main`, `stag`, or `dev`.

## Intent and design spec

- The approved versions are tracked together on `dev` in the native Open Artifact Docs at [artifacts/intent](artifacts/intent) and [artifacts/spec](artifacts/spec).
- Review and edit changes in the separate Intent and Spec documents in Open Artifact (or Claude Projects). Agents consume the native folders through Open Artifact tools/CLI, generating temporary Markdown exports on demand when needed.
- The current scope is prototyping within Stage 2 (Design), currently at the Brand Exploration approval point. Do not start Brand Guidelines, Design System, or Stage 3 (Build).

## Portable artifacts

- Open the native folders with Open Artifact 0.17.0 or a compatible release: `artifacts/intent` and `artifacts/spec` are Docs.
- Use the native folders as the single versioned source of truth. Do not commit duplicate Markdown exports to Git; generate temporary Markdown on demand with `open-artifact export` when needed.
- Run the Open Artifact `check` command for each changed native folder before committing. For Docs, export `--tab Intent` or `--tab Spec` to a temporary Markdown file when needed for reading, review, or Claude Projects synchronization. The `Spec (historical)` tab in Intent is retained for reference and excluded from Intent exports.
- When `open-artifact` is not on `PATH`, agents should use the connected Open Artifact MCP tools (`Artifact`, `ArtifactData`, `ArtifactComments`) or invoke the installed runtime CLI directly via `node`: `~/.agents/open-artifact/runtime/<version>/scripts/open-artifact.mjs` (and `~/.agents/open-artifact/runtime/<version>/vendor/artifact-types/docs/scripts/cli.mjs` for Docs commands such as `read`, `update`, `batch`, `export`, and `check`).
- Keep native Doc tab files, `doc/.sessions.json`, and `doc/.people.json` together. Review them for public-repository suitability. Keep local runtime state, `.artifact.json`, `_agent/`, `doc/history/`, share links, logs, and scratch files out of Git (per each artifact's `.gitignore`). Keep private comments, reference PDFs and credentials out of the public repository.
- Apply agreed changes from Claude Projects to the native source in one PR. After merge, align the Claude Docs to that commit and record the commit reference. The originals in Claude retain their own comments and history.
- Standing rule (Ian, 2026-12-01): the Claude artifacts must always stay synchronized with `artifacts/` on `dev`. Every merge that changes `artifacts/` must be followed, in the same session, by updating the matching Claude artifact (Docs and Design) to the merged commit, never by creating duplicates. If an item in `artifacts/` has no Claude counterpart, create it. Never delete an artifact without Ian's OK. Where they differ, `dev` wins.

## Project memory

- The Claude project memory is mirrored in [.serena/memories](.serena/memories) for Serena and other agents; updates to it go through a PR into `dev`.

## Mandatory tooling

Agents must use these token-saving tools on every task, before falling back to plain grep, find or full-file reads:

- **context7**: look up current library, framework and API documentation through context7 instead of answering from memory.
- **CodeGraph** ([.codegraph](.codegraph)): query the index (`codegraph_explore` or `codegraph explore "<query>"`) to locate and understand code. The index is local and never committed, except its own `.gitignore`.
- **Serena** ([.serena](.serena)): read the Serena instructions manual first, use its memories and symbol tools, and keep [.serena/memories](.serena/memories) in English and mirrored with the Claude project memory.
- This repository currently holds documents only, so CodeGraph and Serena may return little; still query them first and fall back to Open Artifact tools (`open-artifact` CLI or MCP) for the native Docs.
