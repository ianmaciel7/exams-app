# AGENTS.md

Personal exam-prep system (Exams App). Conversation with the owner is in Portuguese; project documents are in English. Work follows GitHub Flow: branch, pull request into `dev`.

## Intent and design spec

- The approved versions are tracked together on `dev` in the native Open Artifact Docs at [artifacts/intent](artifacts/intent) and [artifacts/spec](artifacts/spec).
- Review and edit changes in the separate Intent and Spec documents in Open Artifact (or Claude Projects). Agents consume the native folders through Open Artifact tools/CLI, generating temporary Markdown exports on demand when needed.
- The current scope is prototyping within Stage 2 (Design), currently at the Brand Exploration approval point. Do not start Brand Guidelines, Design System, or Stage 3 (Build).

## Portable artifacts

- Open the native folders with Open Artifact 0.17.0 or a compatible release: `artifacts/intent` and `artifacts/spec` are Docs.
- Use the native folders as the single versioned source of truth. Do not commit duplicate Markdown exports to Git; generate temporary Markdown on demand with `open-artifact export` when needed.
- Run the Open Artifact `check` command for each changed native folder before committing. For Docs, export `--tab Intent` or `--tab Spec` to a temporary Markdown file when needed for reading, review, or Claude Projects synchronization. The `Spec (historical)` tab in Intent is retained for reference and excluded from Intent exports.
- Keep native Doc tab files and `doc/.sessions.json` together. The latter holds writer ID counters used by the editor. Review both for public-repository suitability. Keep new local history, runtime state, share links, logs and scratch files out of Git. The existing tracked history indexes are baseline metadata; do not stage their subsequent local changes. Keep private comments, reference PDFs and credentials out of the public repository.
- Apply agreed changes from Claude Projects to the native source in one PR. After merge, align the Claude Docs to that commit and record the commit reference. The originals in Claude retain their own comments and history.
